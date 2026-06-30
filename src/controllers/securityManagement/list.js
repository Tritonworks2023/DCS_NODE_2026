const { securityManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const listSecurityManagement = async (req, res, next) => {
  try {
    const data = await securityManagementService.listSecurityManagement(
      req.query
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.SECURITY_MANAGEMENT_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listSecurityManagement };
