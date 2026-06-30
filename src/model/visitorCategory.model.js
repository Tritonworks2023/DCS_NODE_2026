const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const visitorcategorySchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management" },
  visitor_category: { type: String },
  icon: { type: String },
  time_limit: { type: String }, // seconds
  is_active: { type: Boolean, default: true },
});
visitorcategorySchema.plugin(timestamps);

mongoose.model("visitor_category", visitorcategorySchema);

module.exports = mongoose.model("visitor_category");
