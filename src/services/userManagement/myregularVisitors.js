const { default: mongoose } = require("mongoose");
const model = require("../../model/index");
const ObjectId = mongoose.Types.ObjectId;
const moment = require("moment");

const listRegularVisitors = async (query) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey,
    sortOrder,
    communityId,
    community_user_id,
    days,
  } = query;

  const sort = {
    [sortkey ? sortkey : "createdAt"]:
      !sortOrder || sortOrder === "DESC" ? -1 : 1,
  };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const regularList = await model.regularVisitorsModel.aggregate([
    {
      $match:community_id? {
        community_id: new ObjectId(communityId),
        community_user_id: new ObjectId(community_user_id),
        is_active: true,
      }:{},
    },
    {
      $match: days
        ? {
            createdAt: {
              $gte: new Date(moment().subtract(Number(days), "days")),
            },
          }
        : {},
    },
    {
      $match: searchKey
        ? {
            $or: [],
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

  return regularList;
};
module.exports = { listRegularVisitors };
