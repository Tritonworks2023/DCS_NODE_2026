const { employeeManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteEmployee = async (req, res, next) => {
  try {
    const data = await employeeManagementService.deleteEmployee(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.EMPLOYEE_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteEmployee };
