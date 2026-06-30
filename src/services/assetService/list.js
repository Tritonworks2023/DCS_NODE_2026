const model = require("../../model/index");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;

const listAssetService = async (query, loggedUser) => {
  const { searchKey, skip, limit, sortkey, sortOrder, community_id, asset_id } =
    query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  if (loggedUser.role === "SUPER ADMIN") {
    queryPipeline = {
      $match: {
        is_active: true,
      },
    };
  } else {
    queryPipeline = {
      $match: asset_id
        ? {
            community_id: new ObjectId(community_id),
            asset_id: new ObjectId(asset_id),
            is_active: true,
          }
        : { community_id: new ObjectId(community_id), is_active: true },
    };
  }

  const recordList = await model.assetServiceModel.aggregate([
    queryPipeline,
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
      $lookup: {
        from: "assets",
        localField: "asset_id",
        foreignField: "_id",
        as: "assetInfo",
      },
    },
    {
      $unwind: {
        path: "$assetInfo",
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $addFields: {
        assetName: "$assetInfo.asset_name",
      },
    },
    {
      $project: {
        assetInfo: 0,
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
module.exports = { listAssetService };
