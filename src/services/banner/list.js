const model = require("../../model/index");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;

const listBanner = async (query, loggedUser) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey,
    sortOrder,
    community_id,
    banner_view,
  } = query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");
  if (!loggedUser || loggedUser?.role === "SUPER ADMIN" ) {
    queryPipeline = {
      $match: {
        is_active: true,
      },
    };
  } else {
    queryPipeline = {
      $match: banner_view
        ? {
            community_id: new ObjectId(community_id),
            banner_view: { $in: [new ObjectId(banner_view)] },
            is_active: true,
          }
        : { community_id: new ObjectId(community_id), is_active: true },
    };
  }

  const recordList = await model.bannerModel.aggregate([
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
        from: "user_types",
        localField: "banner_view",
        foreignField: "_id",
        as: "result",
      },
    },
    {
      $addFields: {
        viewTo: "$result.user_type",
      },
    },
    {
      $project: {
        result: 0,
        banner_view: 0,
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
module.exports = { listBanner };
