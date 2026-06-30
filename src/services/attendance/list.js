const model = require("../../model/index");
const mongoose = require("mongoose");
// const moment = require("moment");
const moment = require("moment-timezone");

// const attendanceList = async (query) => {
//   const {
//     searchKey,
//     skip,
//     limit,
//     sortkey,
//     sortOrder,
//     community_id,
//     user_type,
//     user_id,
//   } = query;

//   const sort = {
//     [sortkey ? sortkey : "createdAt"]:
//       !sortOrder || sortOrder === "DESC" ? -1 : 1,
//   };

//   const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

//   const recordList = await model.attendanceModel.aggregate([
//     {
//       $match:
//         community_id && user_type
//           ? {
//               community_id: new mongoose.Types.ObjectId(community_id),
//               user_type: new mongoose.Types.ObjectId(user_type),
//               is_active: true,
//             }
//           : {
//               community_id: new mongoose.Types.ObjectId(community_id),
//               is_active: true,
//             },
//     },
//     {
//       $match: user_id
//         ? {
//             user_id: new mongoose.Types.ObjectId(user_id),
//             is_active: true,
//           }
//         : {},
//     },
//     {
//       $lookup: {
//         from: "employee_managements",
//         localField: "user_id",
//         foreignField: "_id",
//         as: "userInfo",
//       },
//     },
//     {
//       $unwind: {
//         path: "$userInfo",
//         preserveNullAndEmptyArrays: true,
//       },
//     },
//     {
//       $lookup: {
//         from: "user_types",
//         localField: "user_type",
//         foreignField: "_id",
//         as: "userTypeInfo",
//       },
//     },
//     {
//       $lookup: {
//         from: "community_managements",
//         localField: "community_id",
//         foreignField: "_id",
//         as: "communityInfo",
//       },
//     },
//     {
//       $unwind: {
//         path: "$userInfo",
//         preserveNullAndEmptyArrays: true,
//       },
//     },
//     {
//       $unwind: {
//         path: "$userTypeInfo",
//         preserveNullAndEmptyArrays: true,
//       },
//     },
//     {
//       $unwind: {
//         path: "$communityInfo",
//         preserveNullAndEmptyArrays: true,
//       },
//     },
//     {
//       $addFields: {
//         community_name: "$communityInfo.communinity_name",
//         user_name: "$userInfo.staff_name",
//         user_type_name: "$userTypeInfo.user_type",
//       },
//     },
//     {
//       $match: searchKey
//         ? {
//             $or: [{}],
//           }
//         : {},
//     },
//     {
//       $sort: sort,
//     },
//     {
//       $project: {
//         communityInfo: 0,
//         userInfo: 0,
//         userTypeInfo: 0,
//       },
//     },
//     {
//       $facet: {
//         pagination: [{ $count: "totalCount" }],
//         data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 10 }],
//       },
//     },
//   ]);
//   return recordList;
// };

const attendanceList = async (query) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey,
    sortOrder,
    community_id,
    user_type,
    user_id,
    date, // 👈 single date filter
    shift,
    status,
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

  // 👇 Single date filter (based on 'att_date')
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

  // added shift filter for security

  if (shift) matchStage.shift = shift;

  console.log(matchStage, "============== matchstage");

  const recordList = await model.attendanceModel.aggregate([
    {
      $match: matchStage,
    },
    {
      $lookup: {
        from: "employee_managements",
        localField: "user_id",
        foreignField: "_id",
        as: "userInfo",
      },
    },
    {
      $unwind: {
        path: "$userInfo",
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $lookup: {
        from: "user_types",
        localField: "user_type",
        foreignField: "_id",
        as: "userTypeInfo",
      },
    },
    {
      $lookup: {
        from: "community_managements",
        localField: "community_id",
        foreignField: "_id",
        as: "communityInfo",
      },
    },
    {
      $unwind: {
        path: "$userTypeInfo",
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $unwind: {
        path: "$communityInfo",
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $addFields: {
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
      $match: searchKey
        ? {
            $or: [
              { "userInfo.staff_name": { $regex: searchRegex } },
              { "userTypeInfo.user_type": { $regex: searchRegex } },
              { "communityInfo.communinity_name": { $regex: searchRegex } },
            ],
          }
        : {},
    },
    {
      $sort: sort,
    },
    {
      $project: {
        communityInfo: 0,
        userInfo: 0,
        userTypeInfo: 0,
      },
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

module.exports = { attendanceList };
