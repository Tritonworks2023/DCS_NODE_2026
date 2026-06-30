const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const assignUsersSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management", required: true },
  gate_id: { type: ObjectId, ref: "community_management", required: true },
  security_id: { type: ObjectId, ref: "community_management", required: true },
  date: { type: Array, required: true },
  is_active: { type: Boolean, default: true },
});
assignUsersSchema.plugin(timestamps);

mongoose.model("assign_users", assignUsersSchema);

module.exports = mongoose.model("assign_users");
