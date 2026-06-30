const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Types.ObjectId;

const notificationSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management" },
  user_id: { type: ObjectId, ref: "user" },
  title: { type: String },
  // Notification type & behavior
  type: {
    type: String,
    enum: ["INFO", "ALERT", "REMINDER", "SYSTEM"],
    default: "INFO",
  },
  description: { type: String },
  image: { type: String },
  is_read: { type: Boolean, default: false },
  is_active: { type: Boolean, default: true },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 28800, // 8 hours = 8 * 60 * 60 seconds
  },
  updatedAt: { type: Date, default: Date.now },
});
// notificationSchema.plugin(timestamps);

mongoose.model("notifications", notificationSchema);

module.exports = mongoose.model("notifications");
