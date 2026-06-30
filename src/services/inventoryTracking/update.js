const model = require("../../model/index");

const updateInventoryTracking = async (id, payload) => {
  const data = await model.inventoryTrackingModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateInventoryTracking };
