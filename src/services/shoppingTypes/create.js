const model = require("../../model/index");

const createShoppingTypes = async (payload) => {
  const data = await model.shoppingTypesModel.create({ ...payload });
  return data;
};
module.exports = { createShoppingTypes };
