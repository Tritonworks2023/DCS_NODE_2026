const model = require("../../model/index");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;

const listInventory = async (query) => {
  const { searchKey, skip, limit, sortkey, sortOrder, community_id } = query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const recordList = await model.inventoryModel.aggregate([
    {
      $match: community_id
        ? { community_id: new ObjectId(community_id), is_active: true }
        : {},
    },
    {
      $match: searchKey
        ? {
            $or: [{ stock_name: searchRegex }, { stock_id: searchRegex }],
          }
        : {},
    },
    {
      $lookup: {
        from: "employee_managements",
        localField: "purchased_by",
        foreignField: "_id",
        as: "empInfo",
      },
    },
    {
      $unwind: {
        path: "$empInfo",
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $addFields: {
        purchasedByName: "$empInfo.staff_name",
      },
    },
    {
      $project: {
        empInfo: 0,
      },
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
module.exports = { listInventory };
