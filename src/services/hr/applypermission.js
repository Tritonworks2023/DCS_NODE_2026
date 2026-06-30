const mongoose = require("mongoose");
const model = require("../../model/index");
const { errorMsg } = require("../../utils");

const applyPermission = async (payload) => {
  // 1️⃣ Fetch the employee applying for permission
  const employee = await model.employeeManagementModel.findOne(
    { _id: new mongoose.Types.ObjectId(payload.employee_id) },
    {
      level1_approver_designation: 1,
      level2_approver_designation: 1,
    }
  );

  if (!employee) throw new Error(errorMsg.EMPLOYEE_NOT_FOUND);

  // 2️⃣ Attach approver details dynamically
  if (
    employee.level1_approver_designation &&
    employee.level2_approver_designation
  ) {
    payload.level1_approver_designation = employee.level1_approver_designation;
    payload.level2_approver_designation = employee.level2_approver_designation;
  } else if (employee.level1_approver_designation) {
    payload.level1_approver_designation = employee.level1_approver_designation;
  } else {
    throw new Error("Approver configuration missing for this employee");
  }

  // 3️⃣ Create permission record
  const data = await model.permissionModel.create({
    ...payload,
    applied_date: new Date(),
    level1_approval_status: "PENDING",
    level2_approval_status: employee.level2_approver_designation
      ? "PENDING"
      : null,
    is_active: true,
  });

  return data;
};

module.exports = { applyPermission };
