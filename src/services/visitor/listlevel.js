// list for filter block, level, and wing
const mongoose = require("mongoose");
const model = require("../../model/index");
const ObjectId = mongoose.Types.ObjectId;

const listLevel = async (query) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey,
    sortOrder,
    communityId,
    block,
    wing,
    level,
    unit,
  } = query;

  const sort = {
    [sortkey ? sortkey : "createdAt"]:
      !sortOrder || sortOrder === "DESC" ? -1 : 1,
  };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const recordList = await model.flatManagementModel.aggregate([
    {
      $match: communityId
        ? { is_active: true, community_id: new ObjectId(communityId) }
        : {},
    },
    {
      $match: block
        ? {
            is_active: true,
            terminology_no: block,
          }
        : {},
    },
    {
      $match: wing
        ? {
            is_active: true,
            sub_terminology_no: wing,
          }
        : {},
    },
    {
      $match: level
        ? {
            is_active: true,
            floor_no: level,
          }
        : {},
    },
    {
      $match: searchKey
        ? {
            $or: [
              { flat_no: searchRegex },
              { terminology_no: searchRegex },
              { sub_terminology_no: searchRegex },
              { floor_no: searchRegex },
            ],
          }
        : {},
    },
    {
      $sort: sort,
    },
    {
      $project: {
        is_active: 0,
        __v: 0,
      },
    },
    { $group: { _id: "$floor_no" } }, // group by floor_no
    { $project: { title: "$_id", _id: 0 } }, // rename _id → title
    { $sort: { title: 1 } },
    // {
    //   $facet: {
    //     // pagination: [{ $count: "totalCount" }],
    //     // data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 10 }],
    //     data: [],
    //   },
    // },
  ]);
  return recordList;
};
module.exports = { listLevel };
