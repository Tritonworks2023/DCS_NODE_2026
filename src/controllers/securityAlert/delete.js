const { securityAlertService } = require("../../services/index");
const utils = require("../../utils/index");

const securityAlertDelete = async (req, res, next) => {
  try {
    const data = await securityAlertService.securityAlertDelete(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.SECURITY_ALERT_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { securityAlertDelete };
