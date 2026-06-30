const { securityAlertService } = require("../../services/index");
const utils = require("../../utils/index");

const securityAlertCreate = async (req, res, next) => {
  try {
    const data = await securityAlertService.securityAlertCreate(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.SECURITY_ALERT_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { securityAlertCreate };
