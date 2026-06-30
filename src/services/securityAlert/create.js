const model = require("../../model/index");
const moment = require("moment");

const securityAlertCreate = async (payload) => {
  const date = moment().format("YYMMDDSS");

  const alertId = `AL${date}`;

  payload.alert_id = alertId;

  const data = await model.securityAlertModel.create({ ...payload });
  return data;
};
module.exports = { securityAlertCreate };
