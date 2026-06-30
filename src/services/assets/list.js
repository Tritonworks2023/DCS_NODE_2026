const model = require("../../model/index");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;

const listAsset = async (query) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey,
    sortOrder,
    community_id,
    asset_category,
  } = query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const recordList = await model.assetManagementModel.aggregate([
    {
      $match: community_id
        ? { community_id: new ObjectId(community_id), is_active: true }
        : {},
    },
    {
      $match: asset_category
        ? { asset_category: new ObjectId(asset_category), is_active: true }
        : {},
    },
    {
      $lookup: {
        from: "asset_category",
        localField: "asset_category",
        foreignField: "_id",
        as: "categoryDetails",
      },
    },
    { $unwind: { path: "$categoryDetails", preserveNullAndEmptyArrays: true } },
    {
      $lookup: {
        from: "community_locations",
        localField: "location",
        foreignField: "_id",
        as: "locationDetails",
      },
    },
    { $unwind: { path: "$locationDetails", preserveNullAndEmptyArrays: true } },
    {
      $match: searchKey
        ? {
            $or: [
              { asset_name: searchRegex },
              { asset_tag: searchRegex },
              { "locationDetails.location": searchRegex },
            ],
          }
        : {},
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
module.exports = { listAsset };
