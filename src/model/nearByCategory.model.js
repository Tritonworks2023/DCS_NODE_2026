const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");

const nearBycategorySchema = new mongoose.Schema({
  category: { type: String },
  is_active: { type: Boolean, default: true },
});
nearBycategorySchema.plugin(timestamps);

mongoose.model("near_by_category", nearBycategorySchema);

module.exports = mongoose.model("near_by_category");
