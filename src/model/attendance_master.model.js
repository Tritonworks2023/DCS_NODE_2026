const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Types.ObjectId;

const attendanceMasterSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management" },
  employee_id: { type: ObjectId, ref: "employee_management" },
  user_type: { type: ObjectId, ref: "user_type" },
  user_type_name: { type: String },
  user_name: { type: String },
  shift: { type: String },
  date: { type: Date },
  leave_code_I: { type: String, enum: ["PT", "AB"] },
  leave_code_II: { type: String, enum: ["PT", "AB"] },
  checkInTime: { type: Date },
  checkOutTime: { type: Date },
  working_hours: { type: Number },
  reason: { type: String },
  is_active: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

mongoose.model("attendance_master", attendanceMasterSchema);

module.exports = mongoose.model("attendance_master");
