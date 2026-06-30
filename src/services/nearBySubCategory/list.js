const { default: mongoose } = require("mongoose");
const model = require("../../model/index");

const listNearBySubCategory = async (query) => {
  const { searchKey, skip, limit, sortkey, sortOrder, categoryId } = query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

const recordList = await model.nearBySubCategoryModel.aggregate([
  {
    $match: categoryId
      ? {
          category: new mongoose.Types.ObjectId(categoryId),
          is_active: true,
        }
      : { is_active: true },
  },
  {
    $lookup: {
      from: "near_by_categories", // your actual category collection
      localField: "category",
      foreignField: "_id",
      as: "categoryData",
    },
  },
  {
    $unwind: {
      path: "$categoryData",
      preserveNullAndEmptyArrays: true,
    },
  },
  {
    $addFields: {
      category_name: "$categoryData.category", // extracting the category name
    },
  },
  {
    $project: {
      categoryData: 0, // remove categoryData from the output
    },
  },
  {
    $match: searchKey
      ? {
          $or: [
            { sub_category: { $regex: searchRegex } },
            { category_name: { $regex: searchRegex } },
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

}


module.exports = { listNearBySubCategory };
