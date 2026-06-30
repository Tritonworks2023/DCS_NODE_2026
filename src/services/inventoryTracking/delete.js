const model = require("../../model/index");

const deleteInventoryTracking = async (id) => {
  const data = await model.inventoryTrackingModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteInventoryTracking };
