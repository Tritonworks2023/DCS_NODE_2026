const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const visitorRoleSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management" },
  visitor_category: { type: ObjectId, ref: "visitor_category" },
  visitor_role: { type: String },
  is_active: { type: Boolean, default: true },
});
visitorRoleSchema.plugin(timestamps);

mongoose.model("visitor_role", visitorRoleSchema);

module.exports = mongoose.model("visitor_role");
