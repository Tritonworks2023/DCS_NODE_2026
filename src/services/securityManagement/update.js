const model = require("../../model/index");

const updateSecurityManagement = async (id, payload) => {
  const data = await model.securityManagementModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};

module.exports = { updateSecurityManagement };
