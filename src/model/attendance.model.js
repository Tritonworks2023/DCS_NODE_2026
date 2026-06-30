const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Types.ObjectId;

const attendanceSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management" },
  user_id: { type: ObjectId, ref: "user" },
  user_type: { type: ObjectId, ref: "user_type" },
  date: { type: Date },
  lat: { type: Number },
  lng: { type: Number },
  status: { type: String, enum: ["check-In", "check-Out"] },
  profile_image: { type: String },
  shift: { type: String, enum: ["DAY", "NIGHT", "NA"], default: "NA" },
  auto_checkout: { type: Boolean, default: false },
  is_active: { type: Boolean, default: true },
});
attendanceSchema.plugin(timestamps);

mongoose.model("attendance", attendanceSchema);

module.exports = mongoose.model("attendance");
