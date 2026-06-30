const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");

const ticketCommentSchema = new mongoose.Schema(
  {
    // ticket_id: {
    //   type: mongoose.Types.ObjectId,
    //   ref: "tickets",
    //   required: true,
    // },
    // type: { type: String, enum: ["TASK", "TICKET"], required: true }, // e.g., "TASK" or "TICKET"
    ticket_no: { type: String },
    community_id: {
      type: mongoose.Types.ObjectId,
      ref: "community_management",
      required: true,
    },

    parentId: {
      type: mongoose.Types.ObjectId,
      ref: "ticket_comment",
      default: null, // null → top-level comment
    },

    userId: {
      type: mongoose.Types.ObjectId,
      ref: "user", // or employee_management based on your user system
      required: true,
    },
    username: { type: String, required: true },

    comment: { type: String, required: true },

    profile_image: { type: String },
    image: [],
    likes: [{ type: mongoose.Types.ObjectId, ref: "User" }], // or employee_management
    is_active: { type: Boolean, default: true },
  }
  // { timestamps: true }
);

ticketCommentSchema.plugin(timestamps);
module.exports = mongoose.model("ticket_comment", ticketCommentSchema);
