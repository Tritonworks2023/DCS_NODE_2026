const model = require("../../model/index");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const moment = require("moment-timezone");

const listTracking = async (query) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey,
    sortOrder,
    community_id,
    date,
    user_type,
    employee_id,
  } = query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  let matchStage = { is_active: true };

  if (date) {
    const selectedDate = moment
      .tz(date, "Asia/Kuala_Lumpur")
      .startOf("day")
      .toDate();
    const endDate = moment.tz(date, "Asia/Kuala_Lumpur").endOf("day").toDate();

    matchStage.createdAt = {
      $gte: selectedDate,
      $lt: endDate,
    };
  }

  const recordList = await model.employeeTrackingModel.aggregate([
    {
      $match: community_id
        ? { community_id: new ObjectId(community_id), is_active: true }
        : {},
    },
    {
      $match: matchStage,
    },
    {
      $match: user_type
        ? { employee_type: new ObjectId(user_type), is_active: true }
        : { is_active: true },
    },
    {
      $match: employee_id
        ? { employee_id: new ObjectId(employee_id), is_active: true }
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
      $sort: { createdAt: -1 },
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
module.exports = { listTracking };
