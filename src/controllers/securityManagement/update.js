const { securityManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const updateSecurityManagement = async (req, res, next) => {
  try {
    const data = await securityManagementService.updateSecurityManagement(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.SECURITY_MANAGEMENT_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateSecurityManagement };
