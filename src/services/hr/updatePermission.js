const mongoose = require("mongoose");
const model = require("../../model/index");
const { errorMsg } = require("../../utils");

const updatePermissionStatus = async (id, payload) => {
  const { employee_id, action, rejection_reason } = payload; // action = "APPROVE" | "REJECT" | "CANCEL"

  // 1️⃣ Get employee (approver or applicant)
  const employee = await model.employeeManagementModel
    .findOne({ _id: new mongoose.Types.ObjectId(employee_id) })
    .populate("emp_designation", "designation");

  if (!employee) throw new Error(errorMsg.EMPLOYEE_NOT_FOUND);

  const designationId = employee.emp_designation?._id;
  const designationName = employee.emp_designation?.designation || "";

  // 2️⃣ Get permission record
  const permission = await model.permissionModel.findById(id);
  if (!permission) throw new Error(errorMsg.RECORD_NOT_FOUND);

  const updateData = { updatedAt: new Date() };

  // 3️⃣ Self Cancel logic (employee cancels their own permission)
  if (permission.employee_id.toString() === employee_id && action === "CANCEL") {
    if (
      permission.level1_approval_status === "APPROVED" ||
      permission.level2_approval_status === "APPROVED"
    ) {
      throw new Error(errorMsg.APPROVED_PERMISSION_CANT_CANCELLED);
    }

    updateData.level1_approval_status = "CANCELLED";
    updateData.level2_approval_status = "CANCELLED";
    updateData.rejection_reason = "Cancelled by employee";
    updateData.SANCDT = new Date();

    const cancelledPermission = await model.permissionModel.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true }
    );

    return cancelledPermission;
  }

  // 4️⃣ Level 1 Approver logic
  if (
    permission.level1_approver_designation?.toString() ===
    designationId?.toString()
  ) {
    updateData.level1_approval_status =
      action === "APPROVE" ? "APPROVED" : "REJECTED";
    updateData.level1_approved_by = new mongoose.Types.ObjectId(employee_id);
    updateData.SANCDT = new Date();

    if (action === "REJECT") {
      updateData.rejection_reason =
        rejection_reason || "Rejected by Level 1 Approver";
      updateData.level2_approval_status = "CANCELLED";
    }

    // If no Level 2 approver exists
    if (
      action === "APPROVE" &&
      (!permission.level2_approver_designation ||
        permission.level2_approval_status == null)
    ) {
      updateData.level2_approval_status = "";
    }
  }

  // 5️⃣ Level 2 Approver logic
  else if (
    permission.level2_approver_designation?.toString() ===
    designationId?.toString()
  ) {
    if (permission.level1_approval_status !== "APPROVED") {
      throw new Error(errorMsg.LEVEL1_APPROVAL_IS_NOT_COMPLETED_YET);
    }

    updateData.level2_approval_status =
      action === "APPROVE" ? "APPROVED" : "REJECTED";
    updateData.level2_approved_by = new mongoose.Types.ObjectId(employee_id);
    updateData.SANCDT = new Date();

    if (action === "REJECT") {
      updateData.rejection_reason =
        rejection_reason || "Rejected by Level 2 Approver";
    }
  }

  // 6️⃣ Unauthorized user
  else {
    throw new Error(errorMsg.NOT_AUTHORIZED_TO_UPDATE_PERMISSION);
  }

  // 7️⃣ Final update
  const updatedPermission = await model.permissionModel.findByIdAndUpdate(
    id,
    { $set: updateData },
    { new: true }
  );

  return updatedPermission;
};

module.exports = { updatePermissionStatus };
