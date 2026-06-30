const model = require("../../model/index");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;

// const listInventoryTracking = async (query) => {
//   const { searchKey, skip, limit, sortkey, sortOrder, community_id } = query;

//   const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

//   const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

//   const recordList = await model.inventoryTrackingModel.aggregate([
//     {
//       $match:community_id? { community_id: new ObjectId(community_id), is_active: true }:{},
//     },
//     {
//       $match: searchKey
//         ? {
//             $or: [{}],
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

const listInventoryTracking = async (query) => {
  const { searchKey, skip, limit, sortkey, sortOrder, community_id, taken_by } = query;

  const sort = { [sortkey || "createdAt"]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };
  const searchRegex = new RegExp(["^.*", searchKey || "", ".*$"].join(""), "i");

  const matchConditions = { is_active: true };
  if (community_id) {
    matchConditions.community_id = new ObjectId(community_id);
  }
  if (taken_by) {
    matchConditions.taken_by = new ObjectId(taken_by);
  }

  const recordList = await model.inventoryTrackingModel.aggregate([
    { $match: matchConditions },

    {
      $lookup: {
        from: "inventories",
        localField: "stock_id",
        foreignField: "_id",
        as: "inventory",
      },
    },
    {
      $unwind: {
        path: "$inventory",
        preserveNullAndEmptyArrays: true,
      },
    },

    // Lookup staff details from employee_managements
    {
      $lookup: {
        from: "employee_managements",
        localField: "taken_by",
        foreignField: "_id",
        as: "staffData",
      },
    },
    {
      $unwind: {
        path: "$staffData",
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $addFields: {
        staff_name: "$staffData.staff_name",
        
      },
    },

    // Search support
    {
      $match: searchKey
        ? {
            $or: [
              { staff_name: { $regex: searchRegex } },
              // Add other searchable fields here if needed
            ],
          }
        : {},
    },

    // Sort and paginate
    { $sort: sort },
    {
      $facet: {
        pagination: [{ $count: "totalCount" }],
        data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 10 }],
      },
    },
  ]);

  return recordList;
};



module.exports = { listInventoryTracking };
