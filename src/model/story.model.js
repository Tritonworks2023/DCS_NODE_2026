const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Types.ObjectId;

const storySchema = new mongoose.Schema(
  {
    communityId: { type: ObjectId, required: true },
    phoneNumber: { type: String }, // Or phone number
    image: { type: String, required: true },
    templateImage: { type: String },
    createdAt: {
      type: Date,
      default: Date.now,
    }, // 24h
    updatedAt: { type: Date, default: Date.now },
  },
  //   expires: 86400
  { timestamps: { createdAt: "createdAt", updatedAt: "updatedAt" } }
);

module.exports = mongoose.model("story", storySchema);
