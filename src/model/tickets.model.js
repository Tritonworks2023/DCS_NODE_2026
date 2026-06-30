const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Types.ObjectId;
const { ticketStatus, priority } = require("../utils/enum");

const ticketSchema = new mongoose.Schema({
  ticket_no: { type: String },
  community_id: { type: ObjectId, ref: "community_management", required: true },
  raised_for: { type: String, enum: ["personal", "community"], required: true },
  terminology: { type: String },
  sub_terminology: { type: String },
  ticket_heading: { type: String },
  ticket_description: { type: String },
  category: { type: ObjectId, ref: "category" },
  flat_id: { type: ObjectId, ref: "flat_management" },
  location: { type: String },
  comments: { type: String },
  images: { type: [String], default: [] },
  status: {
    type: String,
    enum: [
      ticketStatus.Open,
      ticketStatus.closed,
      ticketStatus.inProgress,
      ticketStatus.completed,
      ticketStatus.pending,
    ],
    default: ticketStatus.Open,
  },
  resolution_comments: { type: String, default: "" },
  priority: {
    type: String,
    enum: [priority.high, priority.low, priority.medium],
  },
  raised_by: { type: ObjectId, ref: "user" },
  updated_by: { type: ObjectId, ref: "employee_management" },
  assigned_user_type: { type: ObjectId, ref: "user_type" },
  assigned_user_designation: { type: ObjectId, ref: "employee_designation" },
  assigned_to: { type: ObjectId, ref: "employee_management" },
  is_read: { type: Boolean, default: false },
  inbox_message_id: { type: String },
  raised_by_email: { type: String },
  username_by_email: { type: String, default: "" },
  email_generated: { type: Boolean, default: false },
  is_active: { type: Boolean, default: true },
  mail_sent: { type: Boolean, default: false },
  raised_by_name:{ type: String },
  web_ticket:{ type: Boolean, default: false },
});
ticketSchema.plugin(timestamps);

mongoose.model("tickets", ticketSchema);

module.exports = mongoose.model("tickets");
