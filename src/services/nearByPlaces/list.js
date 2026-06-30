const { default: mongoose } = require("mongoose");
const model = require("../../model/index");

// const listNearByPlace = async (query) => {
//   const {
//     searchKey,
//     skip,
//     limit,
//     sortkey,
//     sortOrder,
//     categoryId,
//     subCategoryId,
//   } = query;

//   const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

//   const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

//   const recordList = await model.nearByPlaceModel.aggregate([
//     {
//       $match:
//         categoryId && subCategoryId
//           ? {
//               category: new mongoose.Types.ObjectId(categoryId),
//               sub_category: new mongoose.Types.ObjectId(subCategoryId),
//               is_active: true,
//             }
//           : { is_active: true },
//     },
//     {
//       $match: searchKey
//         ? {
//             $or: [{}],
//           }
//         : {},
//     },
//     {
//       $sort: sort,
//     },
//     {
//       $facet: {
//         pagination: [{ $count: "totalCount" }],
//         data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 10 }],
//       },
//     },
//     {
//       $addFields: {
//         is_visible: false,
//       },
//     },
//   ]);
//   return recordList;
// };

const listNearByPlace = async (query) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey,
    sortOrder,
    categoryId,
    subCategoryId,
  } = query;

  const sort = { [sortkey || "createdAt"]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = searchKey ? new RegExp(`.*${searchKey}.*`, "i") : null;

  const matchConditions = { is_active: true };

  if (categoryId) {
    matchConditions.category = new mongoose.Types.ObjectId(categoryId);
  }

  if (subCategoryId) {
    matchConditions.sub_category = new mongoose.Types.ObjectId(subCategoryId);
  }

  const recordList = await model.nearByPlaceModel.aggregate([
    { $match: matchConditions },

    searchKey
      ? {
          $match: {
            $or: [
              { name: { $regex: searchRegex } },         // Example fields you want to search
              { description: { $regex: searchRegex } },  // Add more fields as needed
            ],
          },
        }
      : { $match: {} },

    { $sort: sort },

    {
      $facet: {
        pagination: [{ $count: "totalCount" }],
        data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 10 }],
      },
    },

    { $addFields: { is_visible: true } },
  ]);

  return recordList;
};



module.exports = { listNearByPlace };
