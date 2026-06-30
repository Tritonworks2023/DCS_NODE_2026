const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const { invoiceIssuePeriod, paymentStatus } = require("../utils/enum");
const ObjectId = mongoose.Types.ObjectId;

const ItemSchema = new mongoose.Schema({
  trxncode: {
    type: String,
    default: "",
  },
  description: {
    type: String,
    // required: true,
  },
  charge_type: {
    type: String,
    // required: true,
    enum: [
      "Build Up",
      "Unit Price",
      "Flat Rate",
      "Selling Price",
      "Share Unit",
    ],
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
  min_qty: {
    type: Number,
    required: true,
    min: 0,
  },
  min_price: {
    type: Number,
    required: true,
    min: 0,
  },
});
const invoiceTemplateSchema = new mongoose.Schema({
  community_id: { type: ObjectId },
  user_id: { type: ObjectId },
  template_name: { type: String },
  template_heading: { type: String },
  invoice_log: { type: String },
  bill_to: {
    name: { type: String },
    line1: { type: String },
    line2: { type: String },
  },
  bill_from: {
    name: { type: String },
    line1: { type: String },
    line2: { type: String },
  },
  // Default to Invoice if not provided
  user_type: [mongoose.Types.ObjectId],
  benificiary_account: { type: String },
  items: [ItemSchema],
  total_amount: { type: Number, require: true },
  currency_type: { type: String, default: "RM" }, // Default to RM if not provided
  disclaimer_note: [],
  invoice_footer: { type: String },
  footer_image: { type: String },
  auto_send: { type: Boolean }, // if auto send specify issue period
  issue_period: {
    type: String,
    enum: [
      invoiceIssuePeriod.annual,
      invoiceIssuePeriod.halfYearly,
      invoiceIssuePeriod.monthly,

      invoiceIssuePeriod.weekly,
      "",
    ],
  },
  // status: { type: String, enum: [paymentStatus.paid, paymentStatus.not_paid] },
  charge_date: { type: Date },
  due_date: { type: Date },
  // is_generate: { type: Boolean, default: false },

  is_penalty_applied: { type: Boolean, default: false },
  penalty_amount: { type: Number, default: 0 },
  penalty_percentage: { type: Number, default: 0 },
  is_active: { type: Boolean, default: true },

  // new keys

  bill_type: { type: String, enum: ["Condo", "Resident"] },
  flat_id: { type: ObjectId, ref: "flat_management" },
  user_id: [{ type: mongoose.Schema.Types.ObjectId, ref: "user_management" }],
  terminology_id: { type: ObjectId, ref: "terminology" },
  sub_terminology_id: { type: ObjectId, ref: "sub_terminology" },

  // for days
  charge_days: { type: Number, default: 0 },
  due_days: { type: Number, default: 0 },
});
invoiceTemplateSchema.plugin(timestamps);

mongoose.model("invoice_template", invoiceTemplateSchema);

module.exports = mongoose.model("invoice_template");
