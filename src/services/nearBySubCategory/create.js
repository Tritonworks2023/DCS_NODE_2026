const model = require("../../model/index");

const createNearBySubCategory = async (payload) => {
  const data = await model.nearBySubCategoryModel.create({ ...payload });
  return data;
};
module.exports = { createNearBySubCategory };
