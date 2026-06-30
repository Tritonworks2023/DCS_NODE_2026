const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");

const messageSchema = new mongoose.Schema({
  senderId: { type: String, required: true },
  receiverId: { type: String, required: true },
  message: { type: String, required: true },
  timestamp: { 
    type: Date, 
    default: Date.now,
    expires: 60 * 60 * 24 * 7 // seconds -> 7 days
  }

});

messageSchema.plugin(timestamps);

mongoose.model("message", messageSchema);

module.exports = mongoose.model("message");
