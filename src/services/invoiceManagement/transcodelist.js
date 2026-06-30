const model = require("../../model/index");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;

const listTransactionCode = async (query) => {
  const { searchKey, skip, limit, sortkey, sortOrder, status, community_id } =
    query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const recordList = await model.transactionCodeModel.aggregate([
    {
      $match: community_id
        ? { communityId: new ObjectId(community_id), is_active: true }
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
      $match: status
        ? {
            status: status,
          }
        : {},
    },
    {
      $sort: sort,
    },
    {
      $facet: {
        pagination: [{ $count: "totalCount" }],
        data: [{ $skip: Number(skip) || 0 }, { $limit: Number(1000) || 10 }],
      },
    },
  ]);
  return recordList;
};
module.exports = { listTransactionCode };
