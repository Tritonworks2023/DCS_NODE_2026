const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");

const allowedMeetingStatus = ["PENDING", "POSTPONED", "COMPLETED", "CANCELLED"];

const minutesmeetingschema = new mongoose.Schema({
  community_id: { type: mongoose.Types.ObjectId },
  meeting_no: String,
  date: Date,
  start_time: String,
  end_time: String,

  venue: String,
  status: {
    type: String,
    enum: allowedMeetingStatus,
    default: "PENDING", // Default status
  },

  attendees: [
    {
      name: String,
      role: String,
      organization: String, // Optional: JMB / vendor
    },
  ],

  absentees: {
    type: [
      {
        name: String,
        role: String,
      }
    ],
    default: [], // ✅ default empty array
  },

  agenda_items: [
    {
      item_no: String,
      title: String,
      description: String,
      assigned_to: [String],
      status: String, // e.g., INFO, JMC, DONE

      sub_items: [
        {
          sub_item_no: String, // e.g., "2.1", "2.2"
          title: String, // optional sub-title
          description: String,
          assigned_to: [String],
          status: String, // INFO, DONE, etc.
        },
      ],
    },
  ],

  signatures: {
    prepared_by: String,
    verified_by: String,
    approved_by: String,
  },
  is_active: { type: Boolean, default: true },
});
minutesmeetingschema.plugin(timestamps);

mongoose.model("minutes_meeting", minutesmeetingschema);

module.exports = mongoose.model("minutes_meeting");
