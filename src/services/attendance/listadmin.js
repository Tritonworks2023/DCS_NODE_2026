const model = require("../../model/index");
const mongoose = require("mongoose");
const moment = require("moment-timezone");

const attendanceListAdmin = async (query) => {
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
    month,
    year,
    employee_designation,
  } = query;

  const sort = {
    [sortkey ? sortkey : "createdAt"]:
      !sortOrder || sortOrder === "DESC" ? -1 : 1,
  };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const matchStage = {
    community_id: new mongoose.Types.ObjectId(community_id),
    is_active: true,
  };

  if (user_type) matchStage.user_type = new mongoose.Types.ObjectId(user_type);
  if (user_id) matchStage.user_id = new mongoose.Types.ObjectId(user_id);

  if (status) matchStage.status = status;
  if (shift) matchStage.shift = shift;

  // 🎯 Date or Month filter
  if (date) {
    const start = moment.tz(date, "Asia/Kuala_Lumpur").startOf("day");
    const end = start.clone().add(1, "day");
    matchStage.createdAt = { $gte: start.toDate(), $lt: end.toDate() };
  } else if (month && year) {
    const startOfMonth = moment
      .tz({ year, month: month - 1 }, "Asia/Kuala_Lumpur")
      .startOf("month");
    const endOfMonth = startOfMonth.clone().endOf("month");
    matchStage.createdAt = {
      $gte: startOfMonth.toDate(),
      $lt: endOfMonth.toDate(),
    };
  }

  const recordList = await model.attendanceModel.aggregate([
    { $match: matchStage },

    // 🔹 Lookups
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

    // 🔹 Add a date-only field
    {
      $addFields: {
        dateOnly: {
          $dateToString: {
            format: "%Y-%m-%d",
            date: "$createdAt",
            timezone: "Asia/Kuala_Lumpur",
          },
        },
        community_name: "$communityInfo.communinity_name",
        user_name: "$userInfo.staff_name",
        user_type_name: "$userTypeInfo.user_type",
        emp_designation: "$userInfo.emp_designation",
      },
    },

    {
      $match: employee_designation
        ? { emp_designation: new mongoose.Types.ObjectId(employee_designation) }
        : {},
    },
    {
      $lookup: {
        from: "employee_designations",
        localField: "emp_designation",
        foreignField: "_id",
        as: "designationInfo",
      },
    },
    { $unwind: { path: "$designationInfo", preserveNullAndEmptyArrays: true } },
    { $addFields: { emp_designation_name: "$designationInfo.designation" } },
    // 🔹 Search filter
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

    // 🔹 Sort by creation time
    { $sort: { createdAt: 1 } },

    // 🔹 Group by user and date
    {
      $group: {
        _id: { user_id: "$user_id", date: "$dateOnly" },
        user_name: { $first: "$user_name" },
        user_type_name: { $first: "$user_type_name" },
        community_name: { $first: "$community_name" },
        community_id: { $first: "$community_id" },
        date: { $first: "$dateOnly" },
        shift: { $first: "$shift" },
        emp_designation: { $first: "$emp_designation" },
        emp_designation_name: { $first: "$emp_designation_name" },
        profile_image: { $first: "$userInfo.profile_image" },

        checkIn: {
          $first: {
            $cond: [
              { $eq: ["$status", "check-In"] },
              { status: "$status", createdAt: "$createdAt" },
              "$$REMOVE",
            ],
          },
        },
        checkOut: {
          $last: {
            $cond: [
              { $eq: ["$status", "check-Out"] },
              { status: "$status", createdAt: "$createdAt" },
              "$$REMOVE",
            ],
          },
        },
      },
    },

    // 🔹 Add working hours calculation
    {
      $addFields: {
        firstCheckIn: "$checkIn.createdAt",
        lastCheckOut: "$checkOut.createdAt",
        totalWorkMinutes: {
          $cond: [
            { $and: ["$checkIn.createdAt", "$checkOut.createdAt"] },
            {
              $divide: [
                { $subtract: ["$checkOut.createdAt", "$checkIn.createdAt"] },
                1000 * 60, // convert ms to minutes
              ],
            },
            0,
          ],
        },
      },
    },

    // 🔹 Convert minutes to HH:mm string
    {
      $addFields: {
        totalWorkHours: {
          $cond: [
            { $gt: ["$totalWorkMinutes", 0] },
            {
              $concat: [
                {
                  $toString: {
                    $floor: { $divide: ["$totalWorkMinutes", 60] },
                  },
                },
                "h ",
                {
                  $toString: {
                    $floor: {
                      $mod: ["$totalWorkMinutes", 60],
                    },
                  },
                },
                "m",
              ],
            },
            "-",
          ],
        },
      },
    },

    // 🔹 Final projection
    {
      $project: {
        _id: 0,
        user_id: "$_id.user_id",
        date: 1,
        user_name: 1,
        user_type_name: 1,
        community_name: 1,
        community_id: 1,
        shift: 1,
        profile_image: 1,
        firstCheckIn: 1,
        lastCheckOut: 1,
        totalWorkHours: 1,
        emp_designation: 1,
        emp_designation_name: 1,
      },
    },

    // 🔹 Sort & Paginate
    { $sort: { date: 1 } },
    {
      $facet: {
        pagination: [{ $count: "totalCount" }],
        data: [{ $skip: Number(skip) || 0 }, { $limit: Number(9999999) || 10 }],
      },
    },
  ]);

  return recordList;
};

module.exports = { attendanceListAdmin };
