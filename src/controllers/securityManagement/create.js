const { securityManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const createSecurityManagement = async (req, res, next) => {
  try {
    const data = await securityManagementService.createSecurityManagement(
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.SECURITY_MANAGEMENT_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createSecurityManagement };
