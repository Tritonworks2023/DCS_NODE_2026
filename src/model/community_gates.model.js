const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const communityGatesSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management" },
  gate_no: { type: Number },
  gate_type: { type: String },
  is_active: { type: Boolean, default: true },
});
communityGatesSchema.plugin(timestamps);

mongoose.model("community_gate", communityGatesSchema);

module.exports = mongoose.model("community_gate");
