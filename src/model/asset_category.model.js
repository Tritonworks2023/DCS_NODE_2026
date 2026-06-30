const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const assetcategorySchema = new mongoose.Schema({
  community_id: { type: ObjectId, required: true },
  type: { type: String },
  is_active: { type: Boolean, default: true },
});
assetcategorySchema.plugin(timestamps);

mongoose.model("asset_category", assetcategorySchema);

module.exports = mongoose.model("asset_category");
