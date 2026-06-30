const model = require("../../model/index");
const mongoose = require("mongoose");
const { errorMsg } = require("../../utils");
const moment = require("moment");

const applyLeave = async (payload) => {
  const parsedLVFRMDT = moment(payload.from_date, "YYYY-MM-DD").toDate();
  const parsedLVTODT = moment(payload.to_date, "YYYY-MM-DD").toDate();
  // check leaves available to apply
  const currentYear = new Date().getFullYear();
  const isAvailable = await model.leaveBalanceModel.findOne({
    employee_id: new mongoose.Types.ObjectId(payload.employee_id),
    leave_year: currentYear,
  });

  if (!isAvailable) {
    throw new Error(errorMsg.NOT_HAVE_ENOUGH_LEAVE);
  }

  if (isAvailable.available_leaves < payload.no_of_days) {
    throw new Error(errorMsg.NOT_HAVE_ENOUGH_LEAVE);
  }
  const existingLeave = await model.leaveDetails.findOne({
    employee_id: new mongoose.Types.ObjectId(payload.employee_id),
    $or: [
      { level1_approver_status: "APPROVED" },
      { level2_approver_status: "APPROVED" }, // example if you have another key
      { level1_approver_status: "PENDING" },
      { level2_approver_status: "PENDING" },
    ],
    from_date: { $lte: moment(parsedLVTODT).toDate() },
    to_date: { $gte: moment(parsedLVFRMDT).toDate() },
  });

  if (existingLeave) {
    throw new Error(errorMsg.LEAVE_ALREADY_APPLIED);
  }

  // Get level of approval from employee details

  const employee = await model.employeeManagementModel.findOne(
    { _id: new mongoose.Types.ObjectId(payload.employee_id) },
    {
      level1_approver_designation: 1,
      level2_approver_designation: 1,
    }
  );

  if (employee) {
    if (employee.level1_approver_designation) {
      payload.level1_approver_designation =
        employee.level1_approver_designation;
      payload.level1_approval_status = "PENDING";
    }

    if (employee.level2_approver_designation) {
      payload.level2_approver_designation =
        employee.level2_approver_designation;
      payload.level2_approval_status = "PENDING";
    }
  }

  console.log("Leave Payload:", payload);

  const data = await model.leaveDetails.create({ ...payload });

  // reduce leaves after applied
  const balLeave = isAvailable.available_leaves - payload.no_of_days;
  await model.leaveBalanceModel.updateOne(
    { _id: new mongoose.Types.ObjectId(isAvailable._id) },
    { $set: { available_leaves: balLeave } }
  );
  return data;
};
module.exports = { applyLeave };
