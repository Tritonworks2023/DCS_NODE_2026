const model = require("../../model/index");

const createAlertCategory = async (payload) => {
  const data = await model.alertCategoryModel.create({ ...payload });
  return data;
};
module.exports = { createAlertCategory };
