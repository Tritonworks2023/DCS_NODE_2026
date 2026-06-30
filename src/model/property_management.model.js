const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Types.ObjectId;

const propertyManagementSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management" },
  company_name: { type: String },
  company_address: { type: String },
  description: { type: String },
  company_contact_persons: [
    { name: { type: String }, contact_no: { type: Number } },
  ],
  contract_start_date: { type: Date },
  contract_end_date: { type: Date },
  document: [{ type: { type: String }, url: { type: String } }],
  is_active: { type: Boolean, default: true },
});
propertyManagementSchema.plugin(timestamps);

mongoose.model("property_management", propertyManagementSchema);

module.exports = mongoose.model("property_management");
