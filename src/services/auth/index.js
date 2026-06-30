const { userLogin } = require("./login");
const { employeeLogin } = require("./employeelogin");
const { superAdminLogin } = require("./superadmin");
const { createOtp, checkPasswordExist } = require("./createOtp");
const { switchEmployeeLogin } = require("./switch");

module.exports = {
  userLogin,
  employeeLogin,
  superAdminLogin,
  createOtp,
  switchEmployeeLogin,
  checkPasswordExist,
};
