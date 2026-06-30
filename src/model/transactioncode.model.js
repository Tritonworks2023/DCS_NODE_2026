const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Schema.Types.ObjectId;

const transactionCodeSchema = new mongoose.Schema({
  communityId: { type: ObjectId, ref: "community_management" },
  transc_code: { type: String },
  description: { type: String },
  transc_type: { type: String },
  deposit_term: { type: String },
  bill_to: { type: String },
  charge_iterest: { type: String },
  deposit_type: { type: String },
  is_active: { type: Boolean, default: true },
});
transactionCodeSchema.plugin(timestamps);

mongoose.model("transaction_code", transactionCodeSchema);

module.exports = mongoose.model("transaction_code");
