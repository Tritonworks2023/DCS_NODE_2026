const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Types.ObjectId;

const otpSchema = new mongoose.Schema(
  {
    phoneNumber: { type: String, required: true }, // Or phone number
    otp: { type: String, required: true },
    createdAt: { type: Date, default: Date.now, expires: 60 }, // 60 sec (1 min)
    updatedAt: { type: Date, default: Date.now },
  },
  { timestamps: { createdAt: "createdAt", updatedAt: "updatedAt" } }
);

module.exports = mongoose.model("otp", otpSchema);
