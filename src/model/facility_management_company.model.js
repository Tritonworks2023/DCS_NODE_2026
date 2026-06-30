const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const facilityManagementCompanySchema = new mongoose.Schema({
  company_name: { type: String },
  company_address: { type: String },
  company_contact_persons: [
    { name: { type: String }, contact_no: { type: Number } },
  ],
  commission_percent: { type: Number },
  is_active: { type: Boolean, default: true },
});
facilityManagementCompanySchema.plugin(timestamps);

mongoose.model("facility_management_company", facilityManagementCompanySchema);

module.exports = mongoose.model("facility_management_company");
