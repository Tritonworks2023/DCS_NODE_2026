const model = require("../../model/index");
const mongoose = require("mongoose");

const listAlertSubCategory = async (query) => {
  const { searchKey, skip, limit, sortkey, sortOrder, category_id } = query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const recordList = await model.alertSubCategoryModel.aggregate([
    {
      $match: category_id
        ? {
            category_id: new mongoose.Types.ObjectId(category_id),
            is_active: true,
          }
        : { is_active: true },
    },
    {
      $lookup: {
        from: "alert_categories",
        localField: "category_id",
        foreignField: "_id",
        as: "cat",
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
      $facet: {
        pagination: [{ $count: "totalCount" }],
        data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 10 }],
      },
    },
  ]);
  return recordList;
};
module.exports = { listAlertSubCategory };
