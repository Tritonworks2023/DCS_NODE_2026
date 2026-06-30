const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const bankAccountNumberSchema = new mongoose.Schema({
  community_id: { type: mongoose.Types.ObjectId, ref: "community_management" },
  acc_no: { type: String },
  description: { type: String },
  type: { type: String },
  group: { type: String },
  budget_control: { type: String },
  industry_code: { type: String },
  is_active: { type: Boolean, default: true },
});
bankAccountNumberSchema.plugin(timestamps);

mongoose.model("bank_account_number", bankAccountNumberSchema);

module.exports = mongoose.model("bank_account_number");
