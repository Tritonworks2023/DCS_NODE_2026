const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const employeeManagementSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management" },
  staff_name: { type: String },
  staff_type: { type: ObjectId, ref: "user_type" },
  phone_number: { type: String },
  country_code: { type: String, default: "+60" }, // Default to +60 if not provided
  password: { type: String },
  address: { type: String },
  document_type: { type: Array },
  document_url: { type: Array },
  joining_date: { type: String },
  salary: { type: Number },
  emp_code: { type: String },
  is_active: { type: Boolean, default: true },
  employee_qr_code: { type: String },
  profile_image: { type: String },
  fb_token: { type: String, default: "" },
  created_by: { type: ObjectId, ref: "user" },
  service_name: { type: String, default: "" },
  shift: { type: String, enum: ["DAY", "NIGHT", "NA"], default: "NA" },
  emp_ic: { type: String, default: "" },
  passport_number: { type: String, default: "" },
  emp_designation: { type: ObjectId, ref: "employee_designation" },
  level1_approver_designation: { type: ObjectId, ref: "employee_designation" },
  level2_approver_designation: { type: ObjectId, ref: "employee_designation" },
  dapartment: { type: String, default: "" },
  staff_code: { type: String, default: "" },
  basic_pay: { type: Number, default: 0 },
  login_first_time: { type: Boolean, default: false },
  email: { type: String, default: "" },
  door_access_qr: { type: String, default: "" },
});
employeeManagementSchema.plugin(timestamps);

mongoose.model("employee_management", employeeManagementSchema);

module.exports = mongoose.model("employee_management");
