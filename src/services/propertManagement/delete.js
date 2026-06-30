const model = require("../../model/index");

const deletePropertyManagement = async (id) => {
  const data = await model.propertyManagementModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deletePropertyManagement };
