const { default: mongoose } = require("mongoose");
const model = require("../../model/index");
const ObjectId = mongoose.Types.ObjectId;

const listDefaulters = async (query) => {
  const { searchKey, skip, limit, sortkey, sortOrder, communityId, createdBy } =
    query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const recordList = await model.invoiceModel.aggregate([
    {
      $match: communityId
        ? {
            community_id: new ObjectId(communityId),
            is_active: true,
            is_defaulter: true,
          }
        : { is_active: true, is_defaulter: true },
    },
    {
      $match: searchKey
        ? {
            $or: [
              {
                resident_name: searchRegex,
              },
              {
                resident_contact_no: searchRegex,
              },
            ],
          }
        : {},
    },

    {
      $addFields: {
        duedays: {
          $toInt: "$due_days",
        },
      },
    },
    {
      $match: {
        duedays: {
          $gt: 40,
        },
      },
    },
    {
      $lookup: {
        from: "users",
        localField: "user_id",
        foreignField: "_id",
        as: "resident_info",
      },
    },
    {
      $unwind: {
        path: "$resident_info",
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $project: {
        resident_info: 1,
        invoice_number: 1,
        due_days: 1,
        amount_due: 1,
        due_date: 1,
        _id: 1,
      },
    },
    {
      $sort: sort,
    },
    {
      $facet: {
        pagination: [{ $count: "totalCount" }],
        data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 10 }],
      },
    },
  ]);
  return recordList;
};
module.exports = { listDefaulters };
