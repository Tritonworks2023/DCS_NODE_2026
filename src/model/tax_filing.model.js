const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const taxFilingSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management" },
  user_id: { type: ObjectId }, // Reference to the Users collectio}n
  tax_year: { type: Number },
  filing_status: { type: String }, // e.g., Single, Married Filing Jointly, etc}.
  income: { type: Number },
  tax_paid: { type: Number },
  refund_due: { type: Number },
  additional_notes: { type: String },
  document_type: { type: String },
  document_url: [],
  is_active: { type: Boolean, default: true },
});
taxFilingSchema.plugin(timestamps);

mongoose.model("tax_Filing", taxFilingSchema);

module.exports = mongoose.model("tax_Filing");
