const { pipeline } = require("nodemailer/lib/xoauth2");
const model = require("../../model/index");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;

const listAds = async (query, loggedUser) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey,
    sortOrder,
    community_id,
    posted_by,
  } = query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  console.log(loggedUser, "loggedUser================================");
  let is_visible = false;
  if (!loggedUser || loggedUser?.role === "SUPER ADMIN") {
    // is_visible = true;
    queryPipeline = {
      $match: {
        is_active: true,
      },
    };
  } else {
    queryPipeline = {
      $match: posted_by
        ? {
            community_id: new ObjectId(community_id),
            posted_by: new ObjectId(posted_by),
            ad_type: "Personal",
            is_active: true,
          }
        : { community_id: new ObjectId(community_id), ad_type: "Community" },
    };
  }

  const recordList = await model.advertisementModel.aggregate([
    queryPipeline,
    {
      $match: searchKey
        ? {
            $or: [
              { title: { $regex: searchRegex } },
              { description: { $regex: searchRegex } },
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
    {
      $addFields: {
        is_visible: is_visible,
      },
    },
  ]);

  return recordList;
};
module.exports = { listAds };
