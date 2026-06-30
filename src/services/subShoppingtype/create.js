const model = require("../../model/index");

const createSubShoppingTypes = async (payload) => {
  const data = await model.subShoppingTypesModel.create({ ...payload });
  return data;
};
module.exports = { createSubShoppingTypes };
