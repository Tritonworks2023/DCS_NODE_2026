const model = require("../../model/index");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;

const listSubmittedForm = async (query) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey,
    sortOrder,
    community_id,
    assigned_to,
    community_user_id,
  } = query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const recordList = await model.changeAddressFormModel.aggregate([
    {
      $match: community_id
        ? {
            community_id: new ObjectId(community_id),
            is_active: true,
          }
        : { community_id: new ObjectId(community_id) },
    },
    {
      $match: assigned_to
        ? {
            assigned_to: new ObjectId(assigned_to),
            is_active: true,
          }
        : {},
    },
    {
      $match: community_user_id
        ? {
            community_user_id: new ObjectId(community_user_id),
            is_active: true,
          }
        : {},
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
module.exports = { listSubmittedForm };
