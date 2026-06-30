const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Schema.Types.ObjectId;
const employeeTrackingSchema = new mongoose.Schema({
  community_id: { type: ObjectId },
  employee_id: { type: ObjectId },
  employee_type: { type: ObjectId },
  designation_id: { type: ObjectId },
  date: { type: String }, // optional to check date from mobile
  Lat: { type: Number },
  Long: { type: Number },
  location: { type: String, default: "" },
  track_time: { type: Date, default: Date.now, expires: 2592000 }, // 30 days
  is_active: { type: Boolean, default: true },
  status: { type: String, default: "" },
});
employeeTrackingSchema.plugin(timestamps);

mongoose.model("employee_tracking", employeeTrackingSchema);

module.exports = mongoose.model("employee_tracking");
