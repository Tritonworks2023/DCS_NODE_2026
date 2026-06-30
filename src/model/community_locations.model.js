const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const communityLocationSchema = new mongoose.Schema({
  community_id: { type: ObjectId, required: true },
  location_code: { type: String },
  location: { type: String },
  is_active: { type: Boolean, default: true },
});
communityLocationSchema.plugin(timestamps);

mongoose.model("community_location", communityLocationSchema);

module.exports = mongoose.model("community_location");
