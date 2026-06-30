const mongoose = require("mongoose");
const model = require("../../model/index");

const listAppliedPermission = async (query) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey,
    sortOrder,
    community_id,
    employee_id,
    designation_id,
    status,
  } = query;

  const sort = { [sortkey || "createdAt"]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };
  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  // Get role of logged-in user
  const getRole = await model.employeeManagementModel
    .findOne({ _id: new mongoose.Types.ObjectId(employee_id) })
    .populate("emp_designation", "designation");

  const designationName = getRole.emp_designation?.designation || "";
  const designationObjId = new mongoose.Types.ObjectId(getRole.emp_designation?._id);

  let matchStage = { is_active: true };

  // 1️⃣ If Office Manager or Building Manager → show all permissions
  if (["OFFICE MANAGER", "BUILDING MANAGER"].includes(designationName)) {
    matchStage = { ...matchStage, community_id: new mongoose.Types.ObjectId(community_id) };
  } 
  // 2️⃣ Else show based on approval role or self
  else {
    matchStage = {
      ...matchStage,
      $or: [
        // Level 1 approver: Pending Level 1
        {
          level1_approver_designation: designationObjId,
          level1_approval_status: "PENDING",
        },
        // Level 2 approver: Only after Level 1 approved
        {
          level2_approver_designation: designationObjId,
          level1_approval_status: "APPROVED",
          level2_approval_status: "PENDING",
        },
        // Self-applied
        {
          employee_id: new mongoose.Types.ObjectId(employee_id),
        },
      ],
    };
  }

  // 3️⃣ Status filter (optional)
  if (status) {
    matchStage.$and = [
      ...(matchStage.$and || []),
      {
        $or: [
          { level1_approval_status: status },
          { level2_approval_status: status },
        ],
      },
    ];
  }

  // 4️⃣ Search filter (optional)
  const searchFilter = searchKey
    ? {
        $or: [
          { reason: searchRegex },
          { FROMTIME: searchRegex },
          { TOTIME: searchRegex },
          { DURATION: searchRegex },
        ],
      }
    : {};

  // 5️⃣ Final aggregation
  const recordList = await model.permissionModel.aggregate([
    { $match: matchStage },
    { $match: searchFilter },
    {
      $lookup: {
        from: "employee_managements",
        localField: "employee_id",
        foreignField: "_id",
        as: "employee_details",
      },
    },
    {
      $lookup: {
        from: "employee_designations",
        localField: "level1_approver_designation",
        foreignField: "_id",
        as: "level1_designation",
      },
    },
    {
      $lookup: {
        from: "employee_designations",
        localField: "level2_approver_designation",
        foreignField: "_id",
        as: "level2_designation",
      },
    },
    { $sort: sort },
    {
      $facet: {
        pagination: [{ $count: "totalCount" }],
        data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 100 }],
      },
    },
  ]);

  return recordList;
};

module.exports = { listAppliedPermission };
