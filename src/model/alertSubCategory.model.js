const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const alertSubCategorySchema = new mongoose.Schema({
//   community_id: { type: ObjectId, required: true },
  category_id: { type: ObjectId, required: true },
  type: { type: String },
  is_active: { type: Boolean, default: true },
});
alertSubCategorySchema.plugin(timestamps);

mongoose.model("alert_sub_category", alertSubCategorySchema);

module.exports = mongoose.model("alert_sub_category");
