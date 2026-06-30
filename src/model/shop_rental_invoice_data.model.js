const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");

const ItemSchema = new mongoose.Schema({
  tranc_code: { type: String },
  tax_code: { type: String },
  description: { type: String },
  from_date: { type: Date },
  to_date: { type: Date },
  initial_reading: { type: Number },
  final_reading: { type: Number },
  qty: { type: Number },
  gst: { type: Number },
  unit_price: { type: Number },
});
const shop_invoiceSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management", required: true },
  invoice_no: { type: String },
  property_no: { type: String },
  customer_name: { type: String },
  date: { type: Date },
  due_date: { type: Date },
  //   code: { type: String },
  //   type: { type: String, enum: ["CREDIT", "DEBIT"] },
  items: [ItemSchema],
  status: {
    type: String,
    enum: ["PAID", "UNPAID", "PARTIALLY PAID"],
    default: "UNPAID",
  },
  is_active: { type: Boolean, default: true },
});
shop_invoiceSchema.plugin(timestamps);

mongoose.model("tax_invoice_shop_rental", shop_invoiceSchema);

module.exports = mongoose.model("tax_invoice_shop_rental");
