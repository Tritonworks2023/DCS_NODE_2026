const { securityManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const getSecurityManagement = async (req, res, next) => {
  try {
    const data = await securityManagementService.getSecurityManagement(
      req.params.id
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
module.exports = { getSecurityManagement };
