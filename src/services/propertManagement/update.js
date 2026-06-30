const model = require("../../model/index");

const updatePropertyManagement = async (id, payload) => {
  const data = await model.propertyManagementModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updatePropertyManagement };
