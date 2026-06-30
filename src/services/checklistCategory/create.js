const model = require("../../model/index");

const createChecklistCategory = async (payload) => {
  const data = await model.checklistCategoryModel.create({ ...payload });
  return data;
};
module.exports = { createChecklistCategory };
