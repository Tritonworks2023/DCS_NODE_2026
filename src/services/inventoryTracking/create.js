const model = require("../../model/index");

// const createInventoryTracking = async (payload) => {
//   const data = await model.inventoryTrackingModel.create({ ...payload });
//   return data;
// };


const createInventoryTracking = async (payload) => {
  // 1. Get inventory stock
  const inventory = await model.inventoryModel.findOne({
    _id: payload.stock_id,
    is_active: true,
  });

  if (!inventory) {
    throw new Error("Inventory item not found");
  }

  // 2. Check available count
  if (inventory.available_count < payload.count_taken) {
    throw new Error("Not enough stock available");
  }

  // 3. Create tracking entry
  const trackingEntry = await model.inventoryTrackingModel.create({ ...payload });

  // 4. Decrease available_count in inventory
  await model.inventoryModel.updateOne(
    { _id: payload.stock_id },
    { $inc: { available_count: -payload.count_taken } }
  );

  return trackingEntry;
};


module.exports = { createInventoryTracking };
