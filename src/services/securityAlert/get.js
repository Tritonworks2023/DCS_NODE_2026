const model = require("../../model/index");

const getSecurityAlert = async (id) => {
  const data = await model.securityAlertModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getSecurityAlert };
