const model = require("../../model/index");

const updateSecurityAlert = async (id, payload) => {
  const data = await model.securityAlertModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateSecurityAlert };
