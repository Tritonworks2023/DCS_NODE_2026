const model = require("../../model/index");
const mongoose = require("mongoose");
const moment = require("moment-timezone");

const groupAttendanceByuser = async (query) => {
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

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const matchStage = {
    community_id: new mongoose.Types.ObjectId(community_id),
    is_active: true,
  };

  if (user_type) matchStage.user_type = new mongoose.Types.ObjectId(user_type);
  if (user_id) matchStage.user_id = new mongoose.Types.ObjectId(user_id);

  if (status) matchStage.status = status;
  if (shift) matchStage.shift = shift;

  // Date or Month filter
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

    // Lookups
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

    {
      $addFields: {
        createdAtMYT: {
          $dateAdd: {
            startDate: "$createdAt",
            unit: "hour",
            amount: 8,
          },
        },
      },
    },

    // Add computed date + day
    {
      $addFields: {
        dateOnly: {
          $dateToString: {
            format: "%Y-%m-%d",
            date: "$createdAtMYT",
          },
        },
        dayName: {
          $switch: {
            branches: [
              {
                case: { $eq: [{ $dayOfWeek: "$createdAtMYT" }, 1] },
                then: "Sun",
              },
              {
                case: { $eq: [{ $dayOfWeek: "$createdAtMYT" }, 2] },
                then: "Mon",
              },
              {
                case: { $eq: [{ $dayOfWeek: "$createdAtMYT" }, 3] },
                then: "Tue",
              },
              {
                case: { $eq: [{ $dayOfWeek: "$createdAtMYT" }, 4] },
                then: "Wed",
              },
              {
                case: { $eq: [{ $dayOfWeek: "$createdAtMYT" }, 5] },
                then: "Thu",
              },
              {
                case: { $eq: [{ $dayOfWeek: "$createdAtMYT" }, 6] },
                then: "Fri",
              },
              {
                case: { $eq: [{ $dayOfWeek: "$createdAtMYT" }, 7] },
                then: "Sat",
              },
            ],
            default: "",
          },
        },

        community_name: "$communityInfo.communinity_name",
        user_name: "$userInfo.staff_name",
        user_type_name: "$userTypeInfo.user_type",
        emp_designation: "$userInfo.emp_designation",
        profile_image: "$userInfo.profile_image",
      },
    },

    // Filter by designation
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

    // Search filter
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

    // Sort by created time
    { $sort: { createdAt: 1 } },
    /*
    // -----------------------------------------------------
    // 1️⃣ GROUP BY DATE PER USER
    // -----------------------------------------------------
    {
      $group: {
        _id: { user_id: "$user_id", date: "$dateOnly" },
        user_name: { $first: "$user_name" },
        emp_designation: { $first: "$emp_designation" },
        emp_designation_name: { $first: "$emp_designation_name" },
        profile_image: { $first: "$profile_image" },
        date: { $first: "$dateOnly" },
        dayName: { $first: "$dayName" },
        shift: { $first: "$shift" },

        checkIn: {
          $first: {
            $cond: [{ $eq: ["$status", "check-In"] }, "$createdAt", "$$REMOVE"],
          },
        },
        checkOut: {
          $last: {
            $cond: [
              { $eq: ["$status", "check-Out"] },
              "$createdAt",
              "$$REMOVE",
            ],
          },
        },
      },
    },
*/
    {
      $group: {
        _id: { user_id: "$user_id", date: "$dateOnly" },
        user_name: { $first: "$user_name" },
        emp_designation: { $first: "$emp_designation" },
        emp_designation_name: { $first: "$emp_designation_name" },
        profile_image: { $first: "$profile_image" },
        date: { $first: "$dateOnly" },
        dayName: { $first: "$dayName" },
        shift: { $first: "$shift" },

        checkIn: {
          $min: {
            $cond: [{ $eq: ["$status", "check-In"] }, "$createdAt", null],
          },
        },
        checkOut: {
          $max: {
            $cond: [{ $eq: ["$status", "check-Out"] }, "$createdAt", null],
          },
        },
      },
    },

    { $sort: { date: 1 } },

    /*
    // Compute total working hours
    {
      $addFields: {
        totalWorkMinutes: {
          $cond: [
            {
              $and: [{ $ne: ["$checkIn", null] }, { $ne: ["$checkOut", null] }],
            },
            {
              $divide: [{ $subtract: ["$checkOut", "$checkIn"] }, 1000 * 60],
            },
            0,
          ],
        },
      },
    },
*/

    // new logic
    {
      $addFields: {
        totalWorkMinutes: {
          $cond: [
            {
              $and: [{ $ne: ["$checkIn", null] }, { $ne: ["$checkOut", null] }],
            },
            {
              $let: {
                vars: {
                  diff: {
                    $subtract: ["$checkOut", "$checkIn"],
                  },
                },
                in: {
                  $cond: [
                    { $lt: ["$$diff", 0] },
                    {
                      // Overnight shift → add 24 hours
                      $divide: [
                        { $add: ["$$diff", 1000 * 60 * 60 * 24] },
                        1000 * 60,
                      ],
                    },
                    {
                      $divide: ["$$diff", 1000 * 60],
                    },
                  ],
                },
              },
            },
            0,
          ],
        },
      },
    },

    {
      $addFields: {
        totalWorkHours: {
          $concat: [
            {
              $toString: {
                $floor: { $divide: ["$totalWorkMinutes", 60] },
              },
            },
            "h ",
            {
              $toString: {
                $round: [{ $mod: ["$totalWorkMinutes", 60] }, 0],
              },
            },
            "m",
          ],
        },
      },
    },

    // -----------------------------------------------------
    // 2️⃣ GROUP ALL RECORDS BY EMPLOYEE
    // -----------------------------------------------------
    {
      $group: {
        _id: "$_id.user_id",
        user_name: { $first: "$user_name" },
        emp_designation: { $first: "$emp_designation" },
        emp_designation_name: { $first: "$emp_designation_name" },
        profile_image: { $first: "$profile_image" },

        records: {
          $push: {
            date: "$date",
            day: "$dayName",
            shift: "$shift",
            checkIn: "$checkIn",
            checkOut: "$checkOut",
            totalWorkHours: "$totalWorkHours",
          },
        },
      },
    },

    // Final formatting
    {
      $project: {
        _id: 0,
        user_id: "$_id",
        user_name: 1,
        emp_designation: 1,
        emp_designation_name: 1,
        profile_image: 1,
        records: 1,
      },
    },

    // Sort employees by name
    { $sort: { user_name: 1 } },

    // Pagination
    {
      $facet: {
        pagination: [{ $count: "totalCount" }],
        data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 50 }],
      },
    },
  ]);

  return recordList;
};

module.exports = { groupAttendanceByuser };
