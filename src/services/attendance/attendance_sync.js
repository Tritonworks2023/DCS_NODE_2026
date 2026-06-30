const model = require("../../model/index");
const mongoose = require("mongoose");
const moment = require("moment-timezone");

const getAttendanceRecords = async (query) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey,
    sortOrder,
    community_id,
    user_type,
    user_id,
    date,
    shift,
    status,
  } = query;

  const sort = {
    [sortkey ? sortkey : "createdAt"]:
      !sortOrder || sortOrder === "DESC" ? -1 : 1,
  };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const userType = await model.userTypeModel.find(
    {
      user_type: { $in: ["SECURITY"] },
    },
    { _id: 1 }
  );

  const userTypeIds = userType.map((u) => u._id);

  const matchStage = {
    community_id: new mongoose.Types.ObjectId(community_id),
    user_type: { $nin: userTypeIds }, // ✅ add this line
    is_active: true,
  };

  if (date) {
    let start, end;
    const localDate = moment.tz(date, "Asia/Kuala_Lumpur").format("YYYY-MM-DD");

    if (shift === "NIGHT") {
      // Night shift: starts at 7 PM local time and ends next day 7 PM
      start = moment.tz(`${localDate} 17:00:00`, "Asia/Kuala_Lumpur");
      end = start.clone().add(1, "day");
    } else {
      // Day shift: starts at 12 AM local time and ends at next day 12 AM
      start = moment.tz(`${localDate} 00:00:00`, "Asia/Kuala_Lumpur");
      end = start.clone().add(1, "day");
      // matchStage.shift = "DAY";
    }

    // Convert to UTC (MongoDB stores ISODate in UTC)
    matchStage.createdAt = {
      $gte: start.toDate(),
      $lt: end.toDate(),
    };
  }

  const recordList = await model.attendanceModel.aggregate([
    { $match: matchStage },
    {
      $match:
        shift === "NIGHT"
          ? { shift: { $in: ["NIGHT"] } }
          : { shift: { $in: ["DAY", "NA"] } },
    },

    // --- Lookups ---
    {
      $lookup: {
        from: "employee_managements",
        localField: "user_id",
        foreignField: "_id",
        as: "userInfo",
      },
    },
    { $unwind: { path: "$userInfo", preserveNullAndEmptyArrays: true } },
    {
      $lookup: {
        from: "user_types",
        localField: "user_type",
        foreignField: "_id",
        as: "userTypeInfo",
      },
    },
    { $unwind: { path: "$userTypeInfo", preserveNullAndEmptyArrays: true } },
    {
      $lookup: {
        from: "community_managements",
        localField: "community_id",
        foreignField: "_id",
        as: "communityInfo",
      },
    },
    { $unwind: { path: "$communityInfo", preserveNullAndEmptyArrays: true } },

    // --- Add key display fields ---
    {
      $addFields: {
        community_name: "$communityInfo.communinity_name",
        user_name: "$userInfo.staff_name",
        user_type_name: "$userTypeInfo.user_type",
      },
    },

    // --- Optional search ---
    {
      $match: searchKey
        ? {
            $or: [
              { user_name: { $regex: searchRegex } },
              { user_type_name: { $regex: searchRegex } },
              { community_name: { $regex: searchRegex } },
            ],
          }
        : {},
    },

    // --- Sort chronologically before grouping ---
    { $sort: { user_id: 1, createdAt: 1 } },

    // --- Group by user and collect all check-ins / outs ---
    {
      $group: {
        _id: "$user_id",
        employee_id: { $first: "$user_id" },
        user_name: { $first: "$user_name" },
        user_type: { $first: "$user_type" },
        user_type_name: { $first: "$user_type_name" },
        community_name: { $first: "$community_name" },
        community_id: { $first: "$community_id" },
        shift: { $first: "$shift" },
        date: { $first: "$date" },

        checkInTimes: {
          $push: {
            $cond: [{ $eq: ["$status", "check-In"] }, "$createdAt", "$$REMOVE"],
          },
        },
        checkOutTimes: {
          $push: {
            $cond: [
              { $eq: ["$status", "check-Out"] },
              "$createdAt",
              "$$REMOVE",
            ],
          },
        },
      },
    },

    // --- Extract first check-in and last check-out ---
    {
      $addFields: {
        checkInTime: { $arrayElemAt: ["$checkInTimes", 0] },
        checkOutTime: {
          $arrayElemAt: [
            "$checkOutTimes",
            { $subtract: [{ $size: "$checkOutTimes" }, 1] },
          ],
        },
      },
    },

    // --- Compute leave codes and working hours ---
    {
      $addFields: {
        leave_code_I: {
          $cond: [{ $ifNull: ["$checkInTime", false] }, "PT", "AB"],
        },
        leave_code_II: {
          $cond: [{ $ifNull: ["$checkOutTime", false] }, "PT", "AB"],
        },
        working_hours: {
          $cond: [
            {
              $and: [
                { $ifNull: ["$checkInTime", false] },
                { $ifNull: ["$checkOutTime", false] },
              ],
            },
            {
              $divide: [
                { $subtract: ["$checkOutTime", "$checkInTime"] },
                1000 * 60 * 60, // convert ms → hours
              ],
            },
            0,
          ],
        },
      },
    },

    // --- Round hours ---
    { $addFields: { working_hours: { $round: ["$working_hours", 2] } } },

    // --- Final projection ---
    {
      $project: {
        // user_name: 1,
        // employee_id: 1,
        // user_type: 1,
        // user_type_name: 1,
        // community_name: 1,
        // community_id: 1,
        // shift: 1,
        // date: 1,
        // checkInTime: 1,
        // checkOutTime: 1,
        // leave_code_I: 1,
        // leave_code_II: 1,
        // working_hours: 1,
        _id: 0,
      },
    },

    // --- Pagination ---
    { $sort: sort },
    // {
    //   $facet: {
    //     pagination: [{ $count: "totalCount" }],
    //     data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 10 }],
    //   },
    // },
  ]);

  return recordList;
};

module.exports = { getAttendanceRecords };
