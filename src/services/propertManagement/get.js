const model = require("../../model/index");

const getPropertyManagement = async (id) => {
  const data = await model.propertyManagementModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getPropertyManagement };
