const model = require("../../model/index");
const mongoose = require("mongoose");

const listEbilling = async (query) => {
  const { searchKey, skip, limit, sortkey, sortOrder, community_id } = query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const recordList = await model.ebillingModel.aggregate([
    {
      $match: community_id
        ? {
            community_id: new mongoose.Types.ObjectId(community_id),
            is_active: true,
          }
        : { is_active: true },
    },

    // --- USER LOOKUP ---
    {
      $lookup: {
        from: "users",
        localField: "user_id",
        foreignField: "_id",
        as: "user_details",
      },
    },
    {
      $unwind: {
        path: "$user_details",
        preserveNullAndEmptyArrays: true,
      },
    },

    {
      $addFields: {
        flatId: {
          $cond: [
            { $eq: [{ $type: "$user_details.flat_id" }, "string"] },
            { $toObjectId: "$user_details.flat_id" }, // convert string → ObjectId
            "$user_details.flat_id",
          ],
        },
      },
    },
    {
      $lookup: {
        from: "flat_managements",
        localField: "flatId",
        foreignField: "_id",
        as: "flat_details",
      },
    },
    {
      $unwind: {
        path: "$flat_details",
        preserveNullAndEmptyArrays: true,
      },
    },
    // SEARCH (modify condition properly)
    {
      $match: searchKey
        ? {
            $or: [
              { "flat_details.flat_no": { $regex: searchKey, $options: "i" } },
              { "user_details.name": { $regex: searchKey, $options: "i" } },
            ],
          }
        : {},
    },

    { $sort: sort },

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
module.exports = { listEbilling };
