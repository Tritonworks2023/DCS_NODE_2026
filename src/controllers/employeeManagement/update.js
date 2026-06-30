const { employeeManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const updateEmployee = async (req, res, next) => {
  try {
    const data = await employeeManagementService.updateEmployee(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.EMPLOYEE_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateEmployee };
