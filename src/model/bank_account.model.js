const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const bankAccountSchema = new mongoose.Schema({
  community_id: { type: mongoose.Types.ObjectId, ref: "community_management" },
  bank_code: { type: String },
  bank_name: { type: String },
  bank_acc_no: { type: String },
  project_code: { type: String },
  gl_acc_no: { type: String },
  bank_charge_gl_acc_no: { type: String },
  gl_acc_name: { type: String },
  bank_charge_gl_acc_name: { type: String },
  is_active: { type: Boolean, default: true },
});
bankAccountSchema.plugin(timestamps);

mongoose.model("bank_account", bankAccountSchema);

module.exports = mongoose.model("bank_account");
