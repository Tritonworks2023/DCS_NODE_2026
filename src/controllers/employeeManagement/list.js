const { employeeManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const listEmployees = async (req, res, next) => {
  try {
    const data = await employeeManagementService.listEmployees(req.query);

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
module.exports = { listEmployees };
