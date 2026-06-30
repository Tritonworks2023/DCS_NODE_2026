const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const regularVisitorSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management" },
  community_user_id: { type: ObjectId, ref: "user" },
  flat_id: { type: ObjectId, ref: "flat_management" },
  visitor_name: { type: String },
  visitor_phone_no: { type: String },
  country_code: { type: String, default: "+60" }, // Default to +60 if not provided
  visitor_photo: { type: String },
  visitor_type: { type: ObjectId },
  role:{type:String},
  visitor_check_in: { type: String, default: "" },
  visitor_check_out: { type: String, default: "" },
  visitor_id: { type: ObjectId, ref: "vendor_management" },
  gate_id: { type: ObjectId, ref: "community_gate" },
  visitor_vehicle_no: { type: String },
  is_active: { type: Boolean, default: true },
});
regularVisitorSchema.plugin(timestamps);

mongoose.model("regular_visitor", regularVisitorSchema);

module.exports = mongoose.model("regular_visitor");
