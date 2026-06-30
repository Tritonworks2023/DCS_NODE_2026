const model = require("../../model/index");
const mongoose = require("mongoose");
const { folderType } = require("../../utils/enum");
const ObjectId = mongoose.Types.ObjectId;

const listFolder = async (query) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey,
    sortOrder,
    folder_type,
    created_by,
  } = query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const recordList = await model.folderManagementModel.aggregate([
    {
      $match: folder_type
        ? {
            folder_type: folder_type,
            // community_id: new ObjectId(community_id),
            created_by: new ObjectId(created_by),
            is_active: true,
          }
        : {},
    },
    // {
    //   $match:
    //     community_id && created_by
    //       ? {
    //           community_id: new ObjectId(community_id),
    //           created_by: new ObjectId(created_by),
    //           is_active: true,
    //         }
    //       : { community_id: new ObjectId(community_id), is_active: true },
    // },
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
    // {
    //   $project: {
    //     is_active: 0,
    //     updatedAt: 0,
    //     createdAt: 0,
    //     __v: 0,
    //   },
    // },
    {
      $facet: {
        pagination: [{ $count: "totalCount" }],
        data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 10 }],
      },
    },
  ]);
  return recordList;
};
module.exports = { listFolder };
