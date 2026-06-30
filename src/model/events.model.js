const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const objectId = mongoose.Types.ObjectId;

const participantSchema = new mongoose.Schema({
  name: String,
  flatNumber: String,
  contact: String,
  country_code: { type: String, default: "+60" }, // Default to +60 if not provided
});

// const attachmentSchema = new mongoose.Schema({
//   fileName: String,
//   url: String,
// });

const eventSchema = new mongoose.Schema({
  eventTitle: { type: String, required: true },
  description: String,
  eventType: String,
  community_id: { type: objectId, required: true },
  organizer: {
    name: String,
    flatNumber: String,
    contact: String,
    country_code: { type: String, default: "+60" }, // Default to +60 if not provided
    email: String,
  },
  date: Date,
  startTime: String,
  endTime: String,
  location: String,
  participants: [participantSchema],
  attachments: { type: [String] },
  is_active: { type: Boolean, default: true },
  status: {
    type: String,
    enum: ["Scheduled", "Completed", "Cancelled"],
    default: "Scheduled",
  },
  created_by: { type: objectId },
});

eventSchema.plugin(timestamps);

mongoose.model("events", eventSchema);

module.exports = mongoose.model("events");
