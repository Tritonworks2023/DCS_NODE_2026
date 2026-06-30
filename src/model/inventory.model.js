const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Types.ObjectId;

const inventorySchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management" },
  stock_name: { type: String },
  stock_id: { type: String },
  stock_rate: { type: Number },
  stock_total_value: { type: Number },
  brand: { type: String },
  available_count: { type: Number },
  date_of_purchase: { type: Date },
  purchased_by: { type: ObjectId },
  description: { type: String },
  imageUrl: [],
  is_active: { type: Boolean, default: true },
});
inventorySchema.plugin(timestamps);

mongoose.model("inventory", inventorySchema);

module.exports = mongoose.model("inventory");
