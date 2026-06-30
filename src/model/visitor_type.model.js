const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const visitorTypeSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management" },
  visitor_type: { type: String },
  is_active: { type: Boolean, default: true },
});
visitorTypeSchema.plugin(timestamps);

mongoose.model("visitor_type", visitorTypeSchema);

module.exports = mongoose.model("visitor_type");
