const model = require("../../model/index");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;

const listregularVisitors = async (query) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey,
    sortOrder,
    community_id,
    community_user_id,
  } = query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const recordList = await model.regularVisitorsModel.aggregate([
    { $match: { is_active: true, community_id: new ObjectId(community_id) } },
    {
      $match: community_user_id
        ? {
            is_active: true,
            community_id: new ObjectId(community_id),
            community_user_id: new ObjectId(community_user_id),
          }
        : {},
    },
    {
      $match: searchKey
        ? {
            $or: [
              { visitor_name: searchRegex },
              { visitor_phone_no: searchRegex },
              // { visitor_check_in: searchRegex },
              { visitor_type: searchRegex },
              { role: searchRegex },
            ],
          }
        : {},
    },
    {
      $lookup: {
        from: "visitor_types",
        localField: "visitor_type",
        foreignField: "_id",
        as: "visitor",
      },
    },
    {
      $unwind: {
        path: "$visitor",
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $sort: sort,
    },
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
        data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 10 }],
      },
    },
  ]);
  return recordList;
};
module.exports = { listregularVisitors };
