const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Types.ObjectId;

const assetsServiceSchema = new mongoose.Schema({
  community_id: { type: ObjectId },
  asset_id: { type: ObjectId },
  serviced_on: { type: Date },
  serviced_by: { type: String },
  cost: { type: Number },
  description: { type: String },
  is_internal_employee: { type: Boolean },
  bill_image: [],
  image: [],
  is_active: { type: Boolean, default: true },
});
assetsServiceSchema.plugin(timestamps);

mongoose.model("assets_service", assetsServiceSchema);

module.exports = mongoose.model("assets_service");
