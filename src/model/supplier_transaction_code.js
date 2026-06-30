const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Schema.Types.ObjectId;

const supplierTransactionCodeSchema = new mongoose.Schema({
  communityId: { type: ObjectId, ref: "community_management" },
  transc_code: { type: String },
  description: { type: String },
  transc_type: { type: String },
  project_code: { type: String },
  account_no: { type: String },
  is_active: { type: Boolean, default: true },
});
supplierTransactionCodeSchema.plugin(timestamps);

mongoose.model("supplier_transaction_code", supplierTransactionCodeSchema);

module.exports = mongoose.model("supplier_transaction_code");
