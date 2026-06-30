const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const objectId = mongoose.Types.ObjectId;
const pointTrackMapSchema = new mongoose.Schema({
  created_by: { type: objectId },
  point_name: { type: String },
  terminology_type: { type: String },
  sub_terminology_type: { type: String },
  description: { type: String },
  community_id: { type: objectId, ref: "community_management" },
  isactive: { type: Boolean, default: true },
  qrcode: { type: String },
});
pointTrackMapSchema.plugin(timestamps);
mongoose.model("point_track_map", pointTrackMapSchema);
module.exports = mongoose.model("point_track_map");
