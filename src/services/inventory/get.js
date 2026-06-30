const model = require("../../model/index");

const getInventory = async (id) => {
  const data = await model.inventoryModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getInventory };
