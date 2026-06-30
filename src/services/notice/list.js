const { default: mongoose } = require("mongoose");
const model = require("../../model/index");
const ObjectId = mongoose.Types.ObjectId;

// const listNotice = async (query) => {
//   console.log('query', query)
//   const { searchKey, skip, limit, sortkey, sortOrder, user_type, communityId,community_id } =
//     query;

//   const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

//   const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

//   const recordList = await model.noticeModel.aggregate([
//     {
//       $match:
//         user_type && communityId
//           ? {
//               community_id: new ObjectId(communityId),
//               view_to: { $in: [new ObjectId(user_type)] },
//               is_active: true,
//             }
//           : { community_id: new ObjectId(communityId), is_active: true },
//     },
//     {
//       $match: searchKey
//         ? {
//             $or: [
//               { title: searchRegex },
//               { event_date: { $regex: searchRegex } },
//             ],
//           }
//         : {},
//     },
//     {
//       $sort: sort,
//     },
//     {
//       $lookup: {
//         from: "user_types",
//         localField: "view_to",
//         foreignField: "_id",
//         as: "result",
//       },
//     },
//     {
//       $addFields: {
//         viewTo: "$result.user_type",
//       },
//     },
//     {
//       $project: {
//         is_active: 0,
//         view_to: 0,
//         result: 0,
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

const listNotice = async (query) => {
  console.log("query", query);
  const {
    searchKey,
    skip = 0,
    limit = 100,
    sortkey = "createdAt",
    sortOrder = "DESC",
    user_type,
    communityId,
    community_id,
  } = query;

  const communityObjectId = new ObjectId(communityId || community_id);

  const sort = { [sortkey]: sortOrder === "ASC" ? 1 : -1 };
  const searchRegex = new RegExp(searchKey || "", "i");

  const matchStage = {
    community_id: communityObjectId,
    is_active: true,
  };

  if (user_type) {
    matchStage.view_to = { $in: [new ObjectId(user_type)] };
  }

  const searchStage = searchKey
    ? {
        $or: [{ title: searchRegex }, { event_date: { $regex: searchRegex } }],
      }
    : {};

  const recordList = await model.noticeModel.aggregate([
    { $match: matchStage },
    ...(searchKey ? [{ $match: searchStage }] : []),
    { $sort: sort },
    {
      $lookup: {
        from: "user_types",
        localField: "view_to",
        foreignField: "_id",
        as: "result",
      },
    },
    {
      $addFields: {
        viewTo: "$result.user_type",
      },
    },
    // 👇 Overwrite document_url with pdf_path
    {
      $addFields: {
        document_url: "$pdf_path",
      },
    },
    {
      $project: {
        is_active: 0,
        view_to: 0,
        result: 0,
        __v: 0,
      },
    },
    {
      $facet: {
        pagination: [{ $count: "totalCount" }],
        data: [{ $skip: Number(skip) }, { $limit: Number(limit) }],
      },
    },
  ]);

  return recordList;
};

module.exports = { listNotice };
