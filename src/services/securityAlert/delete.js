const model = require("../../model/index");

const securityAlertDelete = async (id) => {
  const data = await model.securityAlertModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { securityAlertDelete };
