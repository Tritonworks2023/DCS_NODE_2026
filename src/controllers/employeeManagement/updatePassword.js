const { employeeManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const updatePassword = async (req, res, next) => {
  try {
    const data = await employeeManagementService.updatePassword(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: "Password Updated Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updatePassword };
