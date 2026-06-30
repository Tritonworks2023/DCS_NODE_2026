const model = require("../../model/index");

const createCategory = async (payload) => {
  const data = await model.categoryModel.create({ ...payload });
  return data;
};
module.exports = { createCategory };
