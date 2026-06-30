const model = require("../../model/index");
const mongoose = require("mongoose");

const listWaterReading = async (query) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey,
    sortOrder,
    community_id,
    month,
    property,
    year,
  } = query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const recordList = await model.waterMeterReadingModel.aggregate([
    {
      $match: community_id
        ? {
            is_active: true,
            community_id: new mongoose.Types.ObjectId(community_id),
          }
        : { is_active: true },
    },
    {
      $match: month
        ? { is_active: true, month: Number(month) }
        : { is_active: true },
    },
    {
      $match: year
        ? { is_active: true, year: Number(year) }
        : { is_active: true },
    },
    {
      $match: property
        ? { is_active: true, property: property }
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
module.exports = { listWaterReading };
