const { default: mongoose } = require("mongoose");
const model = require("../../model/index");
const ObjectId = mongoose.Types.ObjectId;
const moment = require("moment");

const listMyVisitors = async (query) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey,
    sortOrder,
    communityId,
    days,
    community_user_id,
  } = query;

  const sort = {
    [sortkey ? sortkey : "createdAt"]:
      !sortOrder || sortOrder === "DESC" ? -1 : 1,
  };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  console.log("community_user_id", community_user_id);
  const myVisitorsList = await model.visitorManagementModel.aggregate([
    {
      $match: communityId
        ? {
            community_id: new ObjectId(communityId),
            $or: [
              { community_user_id: new ObjectId(community_user_id) },
              { flat_id: new ObjectId(community_user_id) },
            ],
            is_active: true,
          }
        : {},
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
            $or: [
              { visitor_name: searchRegex },
              { visitor_phone_no: searchRegex },
              { visitor_type: searchRegex },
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
  return myVisitorsList;
};
module.exports = { listMyVisitors };
