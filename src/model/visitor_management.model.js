const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Types.ObjectId;
const visitorManagementschema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management" },
  community_user_id: { type: ObjectId, ref: "user", index: { required: true } },
  community_user_address: { type: String, default: "" },
  visitor_name: { type: String },
  visitor_photo: { type: String },
  visitor_phone_no: { type: String },
  country_code: { type: String, default: "+60" }, // Default to +60 if not provided
  visitor_proof_doc: { type: String },
  visitor_vehicle_no: { type: String },
  visitor_type: { type: String },
  visitor_going_to: { type: String },
  gate_id: { type: ObjectId, ref: "community_gate" },
  visitor_entry_time: { type: String, default: "" },
  visitor_exit_time: { type: String, default: "" },
  visitor_entry_date_time: { type: Date, default: null },
  visitor_exit_date_time: { type: Date, default: null },
  visitor_qr_code: { type: String },
  qr_code_url: { type: String },
  created_by: {
    type: ObjectId,
    required: true,
    refPath: "created_by_model",
  },
  created_by_model: {
    type: String,
    required: true,
    enum: ["user", "employee_management"],
  },
  is_entered: { type: Boolean, default: false },
  is_visitor_approved: { type: Boolean, default: false },
  status: {
    type: String,
  },
  visitor_role: { type: String, default: "personal visitor" },
  visitor_ic: { type: String, default: "" },
  sub_visitors: [],
  is_exited: { type: Boolean, default: false },
  updated_by: { type: ObjectId },
  is_active: { type: Boolean, default: true },
  time_limit: { type: String },
  pass_no: { type: String },
});
visitorManagementschema.plugin(timestamps);

mongoose.model("visitor_management", visitorManagementschema);

module.exports = mongoose.model("visitor_management");
