const model = require("../../model/index");

const createBillCategory = async (payload) => {
  const data = await model.billCategoriesModel.create({ ...payload });
  return data;
};
module.exports = { createBillCategory };
