const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const { paymentStatus } = require("../utils");

const ItemSchema = new mongoose.Schema({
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
const billSchema = new mongoose.Schema({
  bill_id: { type: String },
  bill_type: { type: String },
  bill_type_id: { type: ObjectId, ref: "bill_categories" },
  community_id: { type: ObjectId, ref: "community_management" },
  user_id: { type: ObjectId, ref: "user" },
  first_name: { type: String },
  last_name: { type: String },
  email: { type: String },
  phone_number: { type: String },
  currency_type: { type: String,default: "RM" }, // Default to INR if not provided
  // flat_id: { type: ObjectId, ref: "flat_management" },
  // floor_no: { type: Number },
  // flat_no: { type: String },
  billing_address: {
    line1: { type: String },
    line2: { type: String },
    line3: { type: String },
    line4: { type: String },
    line5: { type: String },
  },
  items: [ItemSchema],
  amount: { type: Number },
  due_date: { type: Date },
  issued_date: { type: Date, default: new Date() },
  status: {
    type: String,
    enum: [paymentStatus.not_paid, paymentStatus.paid],
    default: paymentStatus.not_paid,
  },
  type: { type: String, enum: ["INCOME", "EXPENSE"] },
  payment_date: { type: Date },
  payment_amount: { type: Number },
  payment_method: { type: String },
  remarks: { type: String },
  is_read: { type: Boolean, default: false },
  is_active: { type: Boolean, default: true },
});
billSchema.plugin(timestamps);

mongoose.model("bills", billSchema);

module.exports = mongoose.model("bills");
