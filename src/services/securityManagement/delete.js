const model = require("../../model/index");

const deleteSecurityManagement = async (id) => {
  const data = await model.securityManagementModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteSecurityManagement };
