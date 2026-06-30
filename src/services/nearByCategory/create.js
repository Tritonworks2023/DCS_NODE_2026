const model = require("../../model/index");

const createNearByCategory = async (payload) => {
  const data = await model.nearByCategoryModel.create({ ...payload });
  return data;
};
module.exports = { createNearByCategory };
