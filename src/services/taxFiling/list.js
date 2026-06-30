const model = require("../../model/index");
const mongoose = require("mongoose");

const listTaxFiling = async (query) => {
  const { searchKey, skip, limit, sortkey, sortOrder, community_id } = query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const recordList = await model.taxFilingModel.aggregate([
    {
      $match: {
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
      $facet: {
        pagination: [{ $count: "totalCount" }],
        data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 10 }],
      },
    },
  ]);
  return recordList;
};
module.exports = { listTaxFiling };
