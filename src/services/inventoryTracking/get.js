const model = require("../../model/index");

const getInventoryTracking = async (id) => {
  const data = await model.inventoryTrackingModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getInventoryTracking };
