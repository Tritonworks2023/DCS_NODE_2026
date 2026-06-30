const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");

const ItemSchema = new mongoose.Schema({
  code: { type: String },
  tax_code: { type: String },
  description: { type: String },
  qty: { type: Number, min: 1 },
  unit_price: { type: Number },
  gst: { type: Number },
});
const debit_credit_schema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management", required: true },
  credit_note_no: { type: String },
  property_no: { type: String },
  name: { type: String },
  date: { type: Date },
  type: { type: String, enum: ["CREDIT", "DEBIT"] },
  due_date: { type: Date },
  items: [ItemSchema],
  total_amount: { type: String }, // below for voucher assign
  applied_amount: { type: String },
  refundable_amount: { type: String },
  balance_amount: { type: String },
  is_active: { type: Boolean, default: true },
});
debit_credit_schema.plugin(timestamps);

mongoose.model("debit_credit_entry", debit_credit_schema);

module.exports = mongoose.model("debit_credit_entry");
