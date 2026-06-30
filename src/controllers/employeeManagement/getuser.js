const { employeeManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const getEmployee = async (req, res, next) => {
  try {
    const data = await employeeManagementService.getEmployee(req.query);
    console.log("data", data);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.EMPLOYEE_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};

const getEmployee1 = async (req, res, next) => {
  try {
    const data = await employeeManagementService.getEmployeebyid(req.params.id);
    console.log("data", data);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.EMPLOYEE_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getEmployee1, getEmployee };
