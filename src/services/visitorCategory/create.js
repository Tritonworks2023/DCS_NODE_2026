const model = require("../../model/index");

const createVisitorCategory = async (payload) => {
  const data = await model.visitorCategoryModel.create({ ...payload });
  return data;
};
module.exports = { createVisitorCategory };
