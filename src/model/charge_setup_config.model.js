const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");

const invoiceSetupConfig = new mongoose.Schema({
  community_id: { type: mongoose.Types.ObjectId, ref: "community_management" },
  transaction_code: { type: String },
  description: { type: String },
  month_due: { type: String },
  charge_type: {
    type: String,
    enum: [
      "Build Up",
      "Unit Price",
      "Flat Rate",
      "Selling Price",
      "Share Unit",
    ],
  },
  price: { type: String },
  unit: { type: String },
  minimum_amount: { type: String },
  minimum_qty: { type: String },
  tax_invoice_type: {
    type: String,
    enum: ["Default", "Inclusive", "Exclusive"],
  },
  use_default_tax_code: { type: Boolean, default: true },
  tax_code: { type: String },
  is_active: { type: Boolean, default: true },
});
invoiceSetupConfig.plugin(timestamps);

mongoose.model("invoice_charge_setup", invoiceSetupConfig);

module.exports = mongoose.model("invoice_charge_setup");
