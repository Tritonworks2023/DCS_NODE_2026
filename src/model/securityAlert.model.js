const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");

const SecurityAlertSchema = new mongoose.Schema({
  community_id: { type: mongoose.Types.ObjectId },
  reported_by: { type: mongoose.Types.ObjectId },
  alert_id: {
    type: String,
    required: true,
    unique: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  alert_type: {
    type: mongoose.Types.ObjectId,
    required: true,
  },
  sub_alert_type: {
    type: mongoose.Types.ObjectId,
    required: true,
  },
  priority_level: {
    type: String,
    required: true,
    enum: ["Low", "Medium", "High", "Critical"],
  },
  status: {
    type: String,
    required: true,
    enum: ["Active", "Resolved", "Under Investigation"],
  },
  media: {
    images: { type: [String], default: [] },
    videos: { type: [String], default: [] },
  },
  resolution: {
    resolved_at: { type: Date, default: null },
    resolution_notes: { type: String, default: null },
  },
  is_active: {
    type: Boolean,
    default: true,
  },
});
SecurityAlertSchema.plugin(timestamps);

module.exports = mongoose.model("SecurityAlert", SecurityAlertSchema);
