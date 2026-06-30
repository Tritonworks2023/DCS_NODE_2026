const { applyLeave } = require("./applyleave");
const { applyPermission } = require("./applypermission");
const { listAppliedLeave } = require("./listappliedleave");
const { listAppliedPermission } = require("./permissionlist");
const { updateLeaveStatus } = require("./updateLeave");
const { updatePermissionStatus } = require("./updatePermission");
const { selfPermissionList } = require("./selfPermissionList");
const { selfLeaveList } = require("./selfleavelist");
const { createPaySlip } = require("./createPayslip");
const { updatePayslip } = require("./updatepayslip");
const { deletePayslip } = require("./deletePayslip");
const { payslipList } = require("./listPayslip");
const { createPayroll } = require("./createPayrollDetails");
const { listPayrollData } = require("./listPayrolldata");
const { updatePayrollData } = require("./updatePayrollData");
const { deletePayRollData } = require("./deletePayrolldata");
const { getpayRollData } = require("./getPayRolldata");
const { getPaySlip } = require("./getPayslip");
const { manualPaySlipEntry } = require("./manualPaySlipEntry");

module.exports = {
  manualPaySlipEntry,
  getPaySlip,
  getpayRollData,
  deletePayRollData,
  updatePayrollData,
  applyLeave,
  applyPermission,
  listAppliedLeave,
  listAppliedPermission,
  updateLeaveStatus,
  updatePermissionStatus,
  selfLeaveList,
  selfPermissionList,
  createPaySlip,
  updatePayslip,
  deletePayslip,
  payslipList,
  createPayroll,
  listPayrollData,
};
