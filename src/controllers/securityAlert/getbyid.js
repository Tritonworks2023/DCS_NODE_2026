const { securityAlertService } = require("../../services/index");
const utils = require("../../utils/index");

const getSecurityAlert = async (req, res, next) => {
  try {
    const data = await securityAlertService.getSecurityAlert(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.SECURITY_ALERT_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getSecurityAlert };
