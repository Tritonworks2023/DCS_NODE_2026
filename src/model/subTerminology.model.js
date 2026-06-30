const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Schema.Types.ObjectId;

const sub_terminologySchema = new mongoose.Schema({
  // communityId: { type: ObjectId, ref: "community_management" },
  terminology_id: { type: ObjectId, ref: "terminology" },
  sub_terminology_name: { type: String },
  is_active: { type: Boolean, default: true },
});
sub_terminologySchema.plugin(timestamps);

mongoose.model("sub_terminology", sub_terminologySchema);

module.exports = mongoose.model("sub_terminology");
