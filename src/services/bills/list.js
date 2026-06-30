const model = require("../../model/index");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const moment = require("moment");

const listBill = async (query) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey,
    sortOrder,
    community_id,
    user_id,
    status,
    fromDate,
    endOfDate,
    selectedYear,
    selectedMonth,
  } = query;

  const sort = {
    [sortkey ? sortkey : "createdAt"]:
      !sortOrder || sortOrder === "DESC" ? -1 : 1,
  };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");
  const fromDate_ = moment(fromDate);
  const endOfDate_ = moment(endOfDate);
  const startOfTheYear = moment().startOf("year").format("YYYY-MM-DD");
  const endOfTheYear = moment().endOf("year").format("YYYY-MM-DD");
  const startOfMonth = moment({
    year: selectedYear,
    month: selectedMonth - 1,
  }).startOf("month");

  const endOfMonth = moment({
    year: selectedYear,
    month: selectedMonth - 1,
  }).endOf("month");

  const recordList = await model.billModel.aggregate([
    {
      $match:
        fromDate && endOfDate
          ? {
              createdAt: {
                $gte: new Date(fromDate_.startOf("days")),
                $lte: new Date(endOfDate_.endOf("days")),
              },
            }
          : {
              createdAt: {
                $gte: new Date(startOfTheYear),
                $lte: new Date(endOfTheYear),
              },
            },
    },
    {
      $match:
        selectedMonth && selectedYear
          ? {
              createdAt: {
                $gte: new Date(startOfMonth),
                $lte: new Date(endOfMonth),
              },
            }
          : {},
    },
    {
      $match: searchKey
        ? {
            $or: [
              { bill_number: searchRegex },
              { description: searchRegex },
              { billCategoryName: searchRegex },
            ],
          }
        : {},
    },
    {
      $match: community_id
        ? {
            community_id: new ObjectId(community_id),
            is_active: true,
          }
        : { is_active: true },
    },
    {
      $match: user_id
        ? {
            user_id: new ObjectId(user_id),
            is_active: true,
          }
        : { is_active: true },
    },
    {
      $match: status
        ? {
            status: status,
            is_active: true,
          }
        : { is_active: true },
    },
    {
      $lookup: {
        from: "bill_categories",
        localField: "bill_type_id",
        foreignField: "_id",
        as: "billCategory",
      },
    },
    {
      $unwind: {
        path: "$billCategory",
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $addFields: {
        billCategoryName: "$billCategory.type",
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
    { $project: { billCategory: 0 } },
    {
      $facet: {
        pagination: [{ $count: "totalCount" }],
        data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 10 }],
      },
    },
  ]);
  return recordList;
};
module.exports = { listBill };
