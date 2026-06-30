const model = require("../../model/index");
const mongoose = require("mongoose");

// const listStory = async (query) => {
//   const {
//     searchKey,
//     skip,
//     limit,
//     sortkey,
//     sortOrder,
//     phoneNumber,
//     communityId,
//   } = query;

//   const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

//   const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

//   const recordList = await model.StoryModel.aggregate([
//     {
//       $match:
//         phoneNumber && communityId
//           ? {
//               phoneNumber: phoneNumber,
//               communityId: new mongoose.Types.ObjectId(communityId),
//             }
//           : { communityId: new mongoose.Types.ObjectId(communityId) },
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


const listStory = async (query) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey,
    sortOrder,
    phoneNumber,
    communityId,
  } = query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };
  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const recordList = await model.StoryModel.aggregate([
    {
      $match: {
        ...(phoneNumber ? { phoneNumber } : {}),
        ...(communityId ? { communityId: new mongoose.Types.ObjectId(communityId) } : {}),
      },
    },
    {
      $match: searchKey
        ? {
            $or: [{ phoneNumber: searchRegex }, { communityId: searchRegex }],
          }
        : {},
    },
    {
      $sort: sort,
    },
    {
      // Lookup from userprofileModel to get username
      $lookup: {
        from: "users",
        localField: "phoneNumber",
        foreignField: "resident_contact_no",
        as: "userProfile",
      },
    },
    {
      $unwind: {
        path: "$userProfile",
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $group: {
        _id: "$phoneNumber",
        phoneNumber: { $first: "$phoneNumber" },
        communityId: { $first: "$communityId" },
        templateImage: { $first: "$templateImage" },
        username: { $first: "$userProfile.resident_name" },
        createdAt: { $first: "$createdAt" },
        updatedAt: { $first: "$updatedAt" },
        __v: { $first: "$__v" },
        image: {
          $push: {
            _id: "$_id",
            story_image: "$image",
            upload_time:"$createdAt"
           
          },
        },
      },
    },
    {
      $unset: ["_id"],
    },
    {
      $facet: {
        pagination: [{ $count: "totalCount" }],
        data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 10 }],
      },
    },
  ]);

  const result = recordList[0] || { pagination: [], data: [] };

  return {
    pagination: result.pagination,
    data: result.data,
  };
};

module.exports = { listStory };
