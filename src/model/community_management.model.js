const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const communityManagementSchema = new mongoose.Schema({
  communinity_name: { type: String },
  community_type: { type: ObjectId },
  community_address: { type: String },
  community_location: {
    pincode: { type: Number },
    state: { type: String },
    country: { type: String },
  },
  community_contact_person: [
    {
      name: { type: String },
      contact_number: { type: String },
      email: { type: String },
      country_code: { type: String, default: "+60" },
      password: { type: String },
    },
  ],
  no_of_flats: { type: Number },
  no_of_tenants: { type: Number },
  no_of_gates: { type: Number },
  flat_terminology: { type: ObjectId, ref: "terminology" },
  terminology_count: { type: Number },
  terminology_list: [{ title: { type: String } }],
  sub_terminology: { type: ObjectId, ref: "sub_terminology" },
  sub_terminology_count: { type: Number },
  sub_terminology_list: [{ title: { type: String } }],
  currency: { type: String },
  payment_plan: { type: ObjectId },
  cost_per_user: { type: Number },
  facility_management_company_handling: {
    type: ObjectId,
    ref: "facility_management_company",
  },
  facility_manager_contact: [
    {
      name: { type: String },
      contact_number: { type: String },
      email: { type: String },
      country_code: { type: String, default: "+60" },
      password: { type: String },
    },
  ],
  security_company_handling: { type: String },
  no_of_security_persons: { type: Number },
  contract_start_date: { type: Date },
  contract_end_date: { type: Date },
  images: [],
  agreement: [
    {
      doc_type: { type: String },
      url: { type: String },
      contract_start_date: { type: Date },
      contract_end_date: { type: Date },
    },
  ],
  maintenance_type: { type: String },
  geofencing: { type: {} },
  is_active: { type: Boolean, default: true },
});
communityManagementSchema.plugin(timestamps);

mongoose.model("community_management", communityManagementSchema);

module.exports = mongoose.model("community_management");
