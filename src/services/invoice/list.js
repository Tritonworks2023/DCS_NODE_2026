const model = require("../../model/index");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;

// const listInvoice = async (query) => {
//   const {
//     searchKey,
//     skip,
//     limit,
//     sortkey,
//     sortOrder,
//     status,
//     community_id,
//     user_id,

//   } = query;

//   const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

//   const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

//   const recordList = await model.invoiceModel.aggregate([
//     {
//       $match: community_id
//         ? { community_id: new ObjectId(community_id), is_active: true }
//         : {},
//     },
//     {
//       $match: user_id
//         ? { user_id: new ObjectId(user_id), is_active: true }
//         : {},
//     }, {
//       $match: user_id
//         ? { user_id: new ObjectId(user_id), is_active: true }
//         : {},
//     },
//     {
//       $match: searchKey
//         ? {
//             $or: [{}],
//           }
//         : {},
//     },
//     {
//       $match: status
//         ? {
//             status: status,
//           }
//         : {},
//     },
//     {
//       $sort: sort,
//     },
//     {
//       $facet: {
//         pagination: [{ $count: "totalCount" }],
//         data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 10 }],
//       },
//     },
//   ]);
//   return recordList;
// };

const listInvoice = async (query) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey,
    sortOrder,
    status,
    community_id,
    user_id,
    startDate,
    endDate,
    billtype,
  } = query;

  const sort = {
    [sortkey || "createdAt"]: !sortOrder || sortOrder === "DESC" ? -1 : 1,
  };
  const searchRegex = new RegExp(["^.*", searchKey || "", ".*$"].join(""), "i");

  const matchConditions = {
    is_active: true,
  };

  if (community_id) {
    matchConditions.community_id = new ObjectId(community_id);
  }

  if (user_id) {
    matchConditions.user_id = new ObjectId(user_id);
  }

  // if (status) {
  //   matchConditions.status = status;
  // }

  if (status === "Paid") {
    matchConditions.is_payment_approved = true;
  }

  if (status === "Not Paid") {
    matchConditions.$or = [
      { status: "Not Paid" },
      {
        $and: [{ status: "Paid" }, { is_payment_approved: false }],
      },
    ];
  }

  if (startDate || endDate) {
    matchConditions.createdAt = {};
    if (startDate) {
      matchConditions.createdAt.$gte = new Date(startDate);
    }
    if (endDate) {
      matchConditions.createdAt.$lte = new Date(endDate);
    }
  }

  // match bill type
  if (billtype) {
    matchConditions.template_name = billtype;
  }

  const recordList = await model.invoiceModel.aggregate([
    { $match: matchConditions },

    { $sort: sort },
    {
      $addFields: {
        charge_date: {
          $cond: {
            if: { $eq: ["$charge_date", null] },
            then: {
              $let: {
                vars: {
                  now: "$$NOW",
                  day: { $toInt: "$charge_days" },
                },
                in: {
                  $dateFromParts: {
                    year: { $year: "$$now" },
                    month: { $month: "$$now" },
                    day: "$$day",
                  },
                },
              },
            },
            else: "$charge_date",
          },
        },
      },
    },

    {
      $addFields: {
        due_date: {
          $cond: {
            if: { $eq: ["$due_date", null] },
            then: {
              $let: {
                vars: {
                  now: "$$NOW",
                  day: { $toInt: "$due_days" },
                },
                in: {
                  $dateFromParts: {
                    year: { $year: "$$now" },
                    month: { $month: "$$now" },
                    day: "$$day",
                  },
                },
              },
            },
            else: "$due_date",
          },
        },
      },
    },

    {
      $lookup: {
        from: "users",
        localField: "user_id",
        foreignField: "_id",
        as: "userData",
      },
    },
    {
      $unwind: {
        path: "$userData",
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $addFields: {
        resident_name: "$userData.resident_name",
      },
    },
    // Optional search stage — Add fields you want to search
    ...(searchKey
      ? [
          {
            $match: {
              $or: [
                { invoice_number: { $regex: searchRegex } },
                { name: { $regex: searchRegex } },
                { resident_name: { $regex: searchRegex } },
                { phone: { $regex: searchRegex } },
              ],
            },
          },
        ]
      : []),

    {
      $facet: {
        pagination: [{ $count: "totalCount" }],
        data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 1000 }],
      },
    },
  ]);

  return recordList;
};

module.exports = { listInvoice };
