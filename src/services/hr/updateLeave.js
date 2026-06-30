const mongoose = require("mongoose");
const model = require("../../model/index");
const { errorMsg } = require("../../utils");

const updateLeaveStatus = async (id, payload) => {
  const { employee_id, action, rejection_reason } = payload; // action = "APPROVE" | "REJECT" | "CANCEL"

  // Get employee
  const employee = await model.employeeManagementModel
    .findOne({ _id: new mongoose.Types.ObjectId(employee_id) })
    .populate("emp_designation", "designation");

  if (!employee) throw new Error(errorMsg.EMPLOYEE_NOT_FOUND);

  const designationId = employee.emp_designation?._id?.toString();
  const designationName = employee.emp_designation?.designation || "";

  // Get leave record
  const leave = await model.leaveDetails.findById(id);
  if (!leave) throw new Error(errorMsg.RECORD_NOT_FOUND);

  console.log("Leave Record:", leave);

  const updateData = { updatedAt: new Date() };

  // Helper → restore leave balance
  const restoreLeaveBalance = async (empId, leaveCode, no_of_days) => {
    if (!leaveCode || !no_of_days) return;

    const leaveYear = new Date().getFullYear();
    await model.leaveBalanceModel.findOneAndUpdate(
      {
        employee_id: new mongoose.Types.ObjectId(empId),
        leave_code: leaveCode,
        leave_year: leaveYear,
      },
      { $inc: { available_leaves: no_of_days } }
    );
  };

  // 🟢 Self cancel (employee cancels their own leave)
  if (leave.employee_id.toString() === employee_id && action === "CANCEL") {
    if (
      leave.level1_approval_status === "APPROVED" ||
      leave.level2_approval_status === "APPROVED"
    ) {
      throw new Error(errorMsg.APPROVED_LEAVE_CANT_CANCELLED);
    }

    updateData.level1_approval_status = "CANCELLED";
    updateData.level2_approval_status = "CANCELLED";
    updateData.rejection_reason = "Cancelled by employee";
    updateData.approved_date = new Date();

    const cancelledLeave = await model.leaveDetails.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true }
    );

    await restoreLeaveBalance(
      employee_id,
      cancelledLeave.leave_code,
      cancelledLeave.no_of_days
    );


    // added push notification
    const notify = {
      fb_token: getUserId.fb_token,
      body: `Hi ${getUserId.resident_name},You Have a new Visitor ${payload.visitor_name}`,
      title: "Visitor Registration",
    };
    const sendNotification = await sendMessage(
      notify,
      utils.service_account.CONNECT
    );

    return cancelledLeave;
  }
  console.log("Designation ID:", designationId);
  console.log(
    "Level 1 Approver Designation:",
    leave.level1_approver_designation?.toString()
  );
  console.log(
    "Level 2 Approver Designation:",
    leave.level2_approver_designation?.toString()
  );
  // 🟡 Level 1 Approver
  if (leave.level1_approver_designation?.toString() === designationId) {
    updateData.level1_approval_status =
      action === "APPROVE" ? "APPROVED" : "REJECTED";
    updateData.level1_approved_by = new mongoose.Types.ObjectId(employee_id);
    updateData.approved_date = new Date();

    if (action === "REJECT") {
      updateData.rejection_reason =
        rejection_reason || "Rejected by Level 1 Approver";
      updateData.level2_approval_status = "CANCELLED";

      await restoreLeaveBalance(
        leave.employee_id,
        leave.leave_code,
        leave.no_of_days
      );
    }

    // If no level 2 approver configured
    if (
      action === "APPROVE" &&
      (!leave.level2_approver_designation || !leave.level2_approval_status)
    ) {
      updateData.level2_approval_status = "";
    }
  }

  // 🟠 Level 2 Approver
  else if (leave.level2_approver_designation?.toString() === designationId) {
    if (leave.level1_approval_status !== "APPROVED") {
      throw new Error(errorMsg.LEVEL1_APPROVAL_IS_NOT_COMPLETED_YET);
    }

    updateData.level2_approval_status =
      action === "APPROVE" ? "APPROVED" : "REJECTED";
    updateData.level2_approved_by = new mongoose.Types.ObjectId(employee_id);
    updateData.approved_date = new Date();

    if (action === "REJECT") {
      updateData.rejection_reason =
        rejection_reason || "Rejected by Level 2 Approver";

      await restoreLeaveBalance(
        leave.employee_id,
        leave.leave_code,
        leave.no_of_days
      );
    }
  }

  // 🔴 Unauthorized user (neither approver nor applicant)
  else {
    throw new Error(errorMsg.NOT_AUTHORIZED_TO_UPDATE_LEAVE);
  }

  // ✅ Final update
  const updatedLeave = await model.leaveDetails.findByIdAndUpdate(
    id,
    { $set: updateData },
    { new: true }
  );

  return updatedLeave;
};

module.exports = { updateLeaveStatus };
