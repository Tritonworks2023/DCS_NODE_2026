const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Schema.Types.ObjectId;

const userTypeSchema = new mongoose.Schema({
  communityId: { type: ObjectId, ref: "community_management" },
  user_type: { type: String },
  is_active: { type: Boolean, default: true },
  resident: { type: Boolean, default: false },
});
userTypeSchema.plugin(timestamps);

mongoose.model("user_type", userTypeSchema);

module.exports = mongoose.model("user_type");
