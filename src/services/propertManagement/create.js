const model = require("../../model/index");

const createPropertyManagement = async (payload) => {
  const data = await model.propertyManagementModel.create({ ...payload });
  return data;
};
module.exports = { createPropertyManagement };
