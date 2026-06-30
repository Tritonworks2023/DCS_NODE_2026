const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");

const meetingschema = new mongoose.Schema({
  community_id: { type: mongoose.Types.ObjectId },
  meeting_date: { type: Date },
  meeting_time: { type: String },
  meeting_title: { type: String },
  meeting_description: { type: String },
  remainder_date: { type: Date },
  is_online: { type: Boolean },
  meeting_link: { type: String },
  meeting_notes:{ type: String },
  venue: { type: String },
  user_type: [mongoose.Schema.Types.ObjectId],
  created_by: { type: mongoose.Types.ObjectId },
  is_active: { type: Boolean, default: true },
});
meetingschema.plugin(timestamps);

mongoose.model("meeting", meetingschema);

module.exports = mongoose.model("meeting");
