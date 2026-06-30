const { securityManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteSecurityManagement = async (req, res, next) => {
  try {
    const data = await securityManagementService.deleteSecurityManagement(
      req.params.id
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.SECURITY_MANAGEMENT_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteSecurityManagement };
