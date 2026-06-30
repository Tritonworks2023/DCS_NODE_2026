const model = require("../../model/index");
const mongoose = require("mongoose");
const { errorMsg } = require("../../utils");

const listAppliedLeave = async (query) => {
  const {
    searchKey,
    skip = 0,
    limit = 100,
    sortkey = "createdAt",
    sortOrder = "DESC",
    community_id,
    employee_id,
    designation_id,
    status,
  } = query;

  const sort = { [sortkey]: sortOrder === "DESC" ? -1 : 1 };
  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  // Fetch employee info and designation
  const getRole = await model.employeeManagementModel
    .findOne({ _id: new mongoose.Types.ObjectId(employee_id) })
    .populate("emp_designation");

  if (!getRole) throw new Error(errorMsg.EMPLOYEE_NOT_FOUND);

  const designationName = getRole.emp_designation?.designation || "";
  //   if (!getRole.emp_designation || !getRole.emp_designation._id) {
  //   throw new Error("Employee designation not configured");    // use this for safe check
  // }

  const designationObjId = new mongoose.Types.ObjectId(
    getRole.emp_designation._id
  );

  // Base match
  let matchStage = {
    is_active: true,
    ...(community_id && {
      community_id: new mongoose.Types.ObjectId(community_id),
    }),
  };

  // 1. OFFICE MANAGER / BUILDING MANAGER → all leaves
  if (
    designationName === "OFFICE MANAGER" ||
    designationName === "BUILDING MANAGER"
  ) {
    if (status) matchStage.status = status.toUpperCase();
  } else {
    // 2. Other employees → self + approver logic
    const selfCondition = {
      employee_id: new mongoose.Types.ObjectId(employee_id),
    };

    const approverConditions = [
      {
        level1_approver_designation: designationObjId,
        level1_approval_status: "PENDING",
      },
      {
        level2_approver_designation: designationObjId,
        level1_approval_status: "APPROVED",
        level2_approval_status: "PENDING",
      },
    ];

    matchStage.$or = [...approverConditions]; //selfCondition,

    if (status) matchStage.status = status.toUpperCase();
  }

  // Build the aggregation pipeline
  const pipeline = [
    { $match: matchStage },

    // Optional search
    ...(searchKey
      ? [
          {
            $match: {
              $or: [
                { leave_reason: { $regex: searchRegex } },
                { remarks: { $regex: searchRegex } },
              ],
            },
          },
        ]
      : []),

    { $sort: sort },

    {
      $facet: {
        pagination: [{ $count: "totalCount" }],
        data: [
          { $skip: Number(skip) },
          { $limit: Number(limit) },
          {
            $lookup: {
              from: "employee_managements",
              localField: "employee_id",
              foreignField: "_id",
              as: "employee_info",
            },
          },
          { $unwind: "$employee_info" },
        ],
      },
    },
  ];

  const recordList = await model.leaveDetails.aggregate(pipeline);
  return recordList;
};

module.exports = { listAppliedLeave };
