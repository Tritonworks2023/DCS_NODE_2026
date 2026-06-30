const model = require("../../model/index");

const updateInventory = async (id, payload) => {
  const data = await model.inventoryModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateInventory };
