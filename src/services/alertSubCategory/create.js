const model = require("../../model/index");

const createSubAlertCategory = async (payload) => {
  const data = await model.alertSubCategoryModel.create({ ...payload });
  return data;
};
module.exports = { createSubAlertCategory };
