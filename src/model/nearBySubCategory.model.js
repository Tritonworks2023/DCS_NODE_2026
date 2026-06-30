const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");

const nearBySubCategorySchema = new mongoose.Schema({
  category: { type: mongoose.Types.ObjectId, ref: "near_by_category" },
  sub_category: { type: String },
  is_active: { type: Boolean, default: true },
});
nearBySubCategorySchema.plugin(timestamps);

mongoose.model("near_by_sub_category", nearBySubCategorySchema);

module.exports = mongoose.model("near_by_sub_category");
