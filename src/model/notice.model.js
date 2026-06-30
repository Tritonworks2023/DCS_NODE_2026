const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Types.ObjectId;

const noticeSchema = new mongoose.Schema({
  community_id: { type: ObjectId },
  view_to: [{ type: mongoose.Schema.Types.ObjectId, ref: "user_type" }],
  thumbnail: { type: String },
  document_type: { type: String },
  event_date: { type: String },
  title: { type: String },
  content: { type: String },
  document_url: { type: String },
  name: { type: String },
  position: { type: String },
  notice_type: { type: String }, // Default to General if not provided
  is_read: [mongoose.Schema.Types.ObjectId],
  is_active: { type: Boolean, default: true },
  pdf_path: { type: String },
});
noticeSchema.plugin(timestamps);

mongoose.model("notice", noticeSchema);

module.exports = mongoose.model("notice");
