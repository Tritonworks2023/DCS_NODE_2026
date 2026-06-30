const { createEmployee } = require("./create");
const { listEmployees } = require("./list");
const { deleteEmployee } = require("./delete");
//const { updateEmployee } = require("./update");
const { updateEmployee, updateEmpMobile } = require("./update");
//const { getEmployee } = require("./get");
const { updatePassword } = require("./updatePassword");
const {
  getEmployee,
  getEmployeeDeatilsMobile,
  getEmployeebyid,
} = require("./get");
module.exports = {
  updatePassword,
  createEmployee,
  deleteEmployee,
  updateEmployee,
  listEmployees,
  getEmployee,
  getEmployeeDeatilsMobile,
  updateEmpMobile,
  getEmployeebyid,
};
