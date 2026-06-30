const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const { paymentStatus } = require("../utils/enum");
const ObjectId = mongoose.Types.ObjectId;

const ItemSchema = new mongoose.Schema({
  // name: {
  //   type: String,
  //   required: true,
  // },
  description: {
    type: String,
    required: true,
  },
  quantity: {
    type: Number,
    // required: true,
    min: 1,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
});

const invoiceSchema = new mongoose.Schema({
  community_id: { type: ObjectId },
  invoice_number: { type: Number },
  user_id: { type: ObjectId, ref: "user" }, // added ref for due notiication cron
  invoice_name: { type: String },
  invoice_heading: { type: String },
  payment_proof: { type: [String], default: [] },
  currency_type: { type: String, default: "RM" }, // Default to RM if not provided
  payment_description: { type: String, default: "" },
  is_payment_approved: { type: Boolean, default: false },
  billing_address: {
    name: { type: String },
    line1: { type: String },
    line2: { type: String },
    line3: { type: String },
    line4: { type: String },
    line5: { type: String },
  },
  billed_address: {
    name: { type: String },
    line1: { type: String },
    line2: { type: String },
    line3: { type: String },
    line4: { type: String },
    line5: { type: String },
  },
  // user_type: [mongoose.Types.ObjectId],
  template_name: { type: String },
  template_heading: { type: String },
  benificiary_account: { type: String },
  items: [ItemSchema],
  total_amount: { type: Number },
  total_paid_amount: { type: Number, default: 0 },
  status: {
    type: String,
    enum: [
      paymentStatus.paid,
      paymentStatus.not_paid,
      paymentStatus.approved,
      paymentStatus.rejected,
    ],
  },
  invoice_path: { type: String },
  charge_date: { type: Date },
  due_date: { type: Date },
  template_id: { type: ObjectId },
  is_active: { type: Boolean, default: true },

  //

  bill_type: { type: String }, // Default to Flat if not provided
  charge_period: { type: String },
  charge_days: { type: String },
  due_days: { type: String },
  interest_rate: { type: Number },
  billplz_id: { type: String },
});
invoiceSchema.plugin(timestamps);

mongoose.model("invoice", invoiceSchema);

module.exports = mongoose.model("invoice");
