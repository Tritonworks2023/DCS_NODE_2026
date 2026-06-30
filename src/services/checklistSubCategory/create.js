const model = require("../../model/index");

const createChecklistSubCategory = async (payload) => {
  const data = await model.checkListSubCategoryModel.create({ ...payload });
  return data;
};
module.exports = { createChecklistSubCategory };
