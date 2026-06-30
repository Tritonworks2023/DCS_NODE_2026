const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const emergencycontactSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management" },
  name: { type: String },
  phone_no: { type: String },
  country_code: { type: String, default: "+60" }, // Default to +60 if not provided
  email: { type: String },
  contact_type: { type: String },
  icon: { type: String },
  is_active: { type: Boolean, default: true },
});
emergencycontactSchema.plugin(timestamps);

mongoose.model("emergency_contact", emergencycontactSchema);

module.exports = mongoose.model("emergency_contact");
