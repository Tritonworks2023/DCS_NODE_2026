const model = require("../../model/index");

const createInventory = async (payload) => {
  const data = await model.inventoryModel.create({ ...payload });
  return data;
};
module.exports = { createInventory };
