const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Types.ObjectId;

const inventoryTrackingSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management" },
  stock_name: { type: String },
  stock_id: { type: ObjectId, ref: "inventory" },
  count_taken: { type: Number },
  date_of_taken: { type: String },
  taken_by: { type: ObjectId },
  description: { type: String },
  imageUrl: [],
  is_approved: { type: Boolean, default: false },
  is_active: { type: Boolean, default: true },
});
inventoryTrackingSchema.plugin(timestamps);

mongoose.model("inventory_tracking", inventoryTrackingSchema);

module.exports = mongoose.model("inventory_tracking");
