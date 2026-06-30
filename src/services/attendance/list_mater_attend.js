const model = require("../../model/index");
const mongoose = require("mongoose");
// const moment = require("moment");
const moment = require("moment-timezone");

const attendanceMasterList = async (query) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey,
    sortOrder,
    community_id,
    user_type,
    user_id,
    month,
    year,
  } = query;

  const sort = {
    [sortkey ? sortkey : "createdAt"]:
      !sortOrder || sortOrder === "DESC" ? -1 : 1,
  };
  let matchQuery = {};
  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");
  // 🗓️ Add month/year filter if provided
  if (month && year) {
    const startOfMonth = moment(`${year}-${month}-01`)
      .startOf("month")
      .toDate();
    const endOfMonth = moment(startOfMonth).endOf("month").toDate();

    matchQuery.date = {
      $gte: startOfMonth,
      $lte: endOfMonth,
    };
  }

  console.log(matchQuery, "========list attendance master ====");

  const recordList = await model.masterAttendanceModel.aggregate([
    { $match: matchQuery },
    {
      $match: community_id
        ? {
            community_id: new mongoose.Types.ObjectId(community_id),
            is_active: true,
          }
        : {
            community_id: new mongoose.Types.ObjectId(community_id),
            is_active: true,
          },
    },
    {
      $match: user_type
        ? {
            user_type: new mongoose.Types.ObjectId(user_type),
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
      $sort: { date: 1 },
    },
  ]);
  return recordList;
};

module.exports = { attendanceMasterList };
