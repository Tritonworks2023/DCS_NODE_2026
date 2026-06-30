const model = require("../../model/index");
const mongoose = require("mongoose");

const listChecklistTitle = async (query) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey,
    sortOrder,
    community_id,
    checklistCategory,
    checklistSubCategory,
  } = query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const recordList = await model.checkListTitleModel.aggregate([
    {
      $match:
        community_id && checklistCategory
          ? {
              community_id: new mongoose.Types.ObjectId(community_id),
              checklistCategory: new mongoose.Types.ObjectId(checklistCategory),
              // checklistSubCategory: new mongoose.Types.ObjectId(
              //   checklistSubCategory
              // ),
              is_active: true,
            }
          : {
              community_id: new mongoose.Types.ObjectId(community_id),
              is_active: true,
            },
    },
    {
      $match:
        community_id && checklistSubCategory
          ? {
              community_id: new mongoose.Types.ObjectId(community_id),
              checklistCategory: new mongoose.Types.ObjectId(checklistCategory),
              checklistSubCategory: new mongoose.Types.ObjectId(
                checklistSubCategory
              ),
              is_active: true,
            }
          : {
              community_id: new mongoose.Types.ObjectId(community_id),
              is_active: true,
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
module.exports = { listChecklistTitle };
