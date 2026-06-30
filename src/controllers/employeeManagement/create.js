const { employeeManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const createEmployee = async (req, res, next) => {
  try {
    const data = await employeeManagementService.createEmployee(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.EMPLOYEE_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {

     return res.json({
      Status: "Failed",
      Message: error.message || "Something went wrong",
      Data: {},
      Code: 400,
    });
  
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createEmployee };
