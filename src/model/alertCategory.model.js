const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const alertcategorySchema = new mongoose.Schema({
  //   community_id: { type: ObjectId, required: true },
  category: { type: String },
  is_active: { type: Boolean, default: true },
});
alertcategorySchema.plugin(timestamps);

mongoose.model("alert_category", alertcategorySchema);

module.exports = mongoose.model("alert_category");
