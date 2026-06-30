const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Types.ObjectId;

const securityManagementSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management" },
  company_name: { type: String },
  company_address: { type: String },
  email: { type: String },
  description: { type: String },
  company_contact_persons: [
    {
      name: { type: String },
      contact_no: { type: Number },
      country_code: { type: String, default: "+60" },
    },
  ],
  commission_percent: { type: Number },
  contract_start_date: { type: Date },
  contract_end_date: { type: Date },
  security_count: { type: Number },
  document: [{ type: { type: String }, url: { type: String } }],
  is_active: { type: Boolean, default: true },
  vendor_code: { type: String },
  contract_person: { type: String },
  contract_number: { type: Number },
  company_id: { type: String },

  // new fields
  contact_no: { type: String },
  group_no: { type: String },
  payment_terms: { type: String },
  identification_type: { type: String },
  identification_id: { type: String },
  tin: { type: String },
  supplier_gst_no: { type: String },
  gst_reg_date: { type: Date },
  gst_end_date: { type: Date },
  self_billed_approval_date: { type: Date },
  supplier_brn: { type: String },
  // address_line_1: { type: String },
  // address_line_2: { type: String },
  city: { type: String },
  state: { type: String },
  postal_code: { type: String },
  state_code: { type: String },
  country: { type: String },
  country_code: { type: String },
  enable_auto_pay: { type: Boolean, default: false },
  bank_code: { type: String },
  bank_account_no: { type: String },
  fax_no: { type: String },
});
securityManagementSchema.plugin(timestamps);

mongoose.model("security_management", securityManagementSchema);

module.exports = mongoose.model("security_management");
