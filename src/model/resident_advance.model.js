const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const residentAdvanceSchema = new mongoose.Schema({
  community_id: { type: mongoose.Types.ObjectId, ref: "community_management" },
  user_id: { type: mongoose.Types.ObjectId, ref: "users" },
  amount: { type: Number },
  is_active: { type: Boolean, default: true },
});
residentAdvanceSchema.plugin(timestamps);

mongoose.model("resident_advance", residentAdvanceSchema);

module.exports = mongoose.model("resident_advance");
