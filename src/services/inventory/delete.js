const model = require("../../model/index");

const deleteInventory = async (id) => {
  const data = await model.inventoryModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteInventory };
