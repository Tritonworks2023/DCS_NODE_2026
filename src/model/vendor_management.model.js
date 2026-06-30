const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const vendorManagementSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management" },
  community_user_id: { type: ObjectId, ref: "user" },
  community_user_flat_id: { type: ObjectId, ref: "flat_management" },
  vendor_id: { type: String, default: "" },
  vendor_ic: { type: String, default: "" },
  vendor_name: { type: String },
  role: { type: String },
  vendor_phone_no: { type: String },
  country_code: { type: String, default: "+60" }, // Default to +60 if not provided
  email: { type: String, default: "" },
  vendor_photo: { type: String },
  vendor_type: { type: ObjectId, ref: "visitor_type" },
  vendor_address: { type: String },
  vendor_documents: [{ doc_type: { type: String }, url: { type: String } }],
  vendor_qr: { type: String },
  contract_start_date: { type: Date },
  contract_end_date: { type: Date },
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
  is_active: { type: Boolean, default: true },
});
vendorManagementSchema.plugin(timestamps);

mongoose.model("vendor_management", vendorManagementSchema);

module.exports = mongoose.model("vendor_management");
