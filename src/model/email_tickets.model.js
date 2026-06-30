const mongoose = require("mongoose");
const { Schema } = mongoose;

const emailSchema = new Schema(
  {
    community_id: { type: mongoose.Types.ObjectId },
    message_id: { type: String, index: true }, // unique Gmail/IMAP ID
    subject: { type: String, default: "" },
    from: { type: String, default: "" },
    to: { type: String, default: "" },
    cc: { type: String, default: "" },
    date: { type: Date },
    body_text: { type: String },
    body_html: { type: String },
    attachments: [
      {
        filename: String,
        contentType: String,
        size: Number,
        contentId: String,
      },
    ],
    is_seen: { type: Boolean, default: false },
    folder: { type: String, default: "INBOX" },
    fetched_at: { type: Date, default: Date.now },
  },
  { timestamps: true } // adds createdAt and updatedAt
);

// // Optional: prevent duplicate entries per email
// emailSchema.index({ message_id: 1, folder: 1 }, { unique: true });

module.exports = mongoose.model("Email", emailSchema);
