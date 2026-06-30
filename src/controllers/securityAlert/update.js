const { securityAlertService } = require("../../services/index");
const utils = require("../../utils/index");

const updateSecurityAlert = async (req, res, next) => {
  try {
    const data = await securityAlertService.updateSecurityAlert(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.SECURITY_ALERT_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateSecurityAlert };
