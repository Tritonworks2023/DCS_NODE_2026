const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");

const communityTypeSchema = new mongoose.Schema({
  community_type: { type: String },
  is_active: { type: Boolean, default: true },
});
communityTypeSchema.plugin(timestamps);

mongoose.model("community_type", communityTypeSchema);

module.exports = mongoose.model("community_type");
