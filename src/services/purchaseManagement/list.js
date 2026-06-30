const model = require("../../model/index");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;

const listPurchase = async (query) => {
  const { searchKey, skip, limit, sortkey, sortOrder, communityId,community_id } = query;

  const sort = {
    [sortkey ? sortkey : "createdAt"]:
      !sortOrder || sortOrder === "DESC" ? -1 : 1,
  };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  combinedCommunity= communityId || community_id
  console.log('combinedCommunity', combinedCommunity)

  const recordList = await model.purchaseModel.aggregate([
    {
      $match: combinedCommunity
        ? {
            is_active: true,
            community_id: new ObjectId(combinedCommunity),
          }
        : { is_active: true },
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
module.exports = { listPurchase };
