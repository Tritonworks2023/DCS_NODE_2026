const model = require("../../model/index");

const listCommunity = async (query) => {
  const { searchKey, skip, limit, sortkey, sortOrder } = query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const recordList = await model.communityManagementModel.aggregate([
    { $match: { is_active: true } },
    {
      $lookup: {
        from: "community_types",
        localField: "community_type",
        foreignField: "_id",
        as: "communityTypeInfo",
      },
    },
    {
      $unwind: {
        path: "$communityTypeInfo",
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $addFields: {
        communityTypeName: "$communityTypeInfo.community_type",
      },
    },
    {
      $match: searchKey
        ? {
            $or: [{}],
          }
        : {},
    },
    {
      $sort: sort,
    },
    {
      $project: {
        is_active: 0,
        updatedAt: 0,
        createdAt: 0,
        communityTypeInfo: 0,
        __v: 0,
      },
    },
    {
      $facet: {
        pagination: [{ $count: "totalCount" }],
        data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 100 }],
      },
    },
  ]);
  return recordList;
};
module.exports = { listCommunity };
