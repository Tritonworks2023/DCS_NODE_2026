const model = require("../../model/index");
const mongoose = require("mongoose");

// const listUsertype = async (query) => {
//   const { searchKey, skip, limit, sortkey, sortOrder, communityId } = query;

//   const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

//   const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

//   const recordList = await model.userTypeModel.aggregate([
//     {
//       $match: communityId
//         ? { is_active: true, communityId: communityId }
//         : { is_active: true },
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
//       $project: {
//         is_active: 0,
//         updatedAt: 0,
//         createdAt: 0,
//         __v: 0,
//       },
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

const listUsertype = async (query) => {
  console.log("query", query);
  const { searchKey, skip, limit, sortkey, sortOrder, community_id, resident } =
    query;

  const sort = {
    [sortkey || "createdAt"]: !sortOrder || sortOrder === "DESC" ? -1 : 1,
  };
  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const matchConditions = {
    is_active: true,
    // user_type: { $ne: "SERVICE PROVIDER" },
  };

  if (community_id) {
    matchConditions.communityId = new mongoose.Types.ObjectId(community_id);
  }

  // Handle real boolean from query string ("true"/"false" → true/false)
  if (resident === "true") {
    matchConditions.resident = true;
  } else if (resident === "false") {
    matchConditions.resident = false;
  }

  const searchConditions = searchKey
    ? {
        $or: [
          { user_type: { $regex: searchRegex, $options: "i" } }, // case-insensitive
        ],
      }
    : {};

  const recordList = await model.userTypeModel.aggregate([
    { $match: matchConditions },
    ...(searchKey ? [{ $match: searchConditions }] : []),
    { $sort: sort },
    {
      $project: {
        is_active: 0,
        updatedAt: 0,
        createdAt: 0,
        __v: 0,
      },
    },
    {
      $facet: {
        pagination: [{ $count: "totalCount" }],
        data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 50 }],
      },
    },
  ]);

  return recordList;
};
module.exports = { listUsertype };
