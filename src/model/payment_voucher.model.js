const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Types.ObjectId;

const ItemSchema = new mongoose.Schema({
  project_no: { type: String },
  account_no: { type: String },
  account_description: { type: String },
  debit: { type: Number },
  credit: { type: Number },
  entry_description: { type: String },
});

const PaymentVoucherSchema = new mongoose.Schema(
  {
    community_id: { type: ObjectId, required: true },
    // voucher_type: { type: String, enum: ["GL", "SUPPLIER", "CUSTOMER"] },
    voucher_no: { type: String },
    voucher_date: { type: Date },
    paid_to: { type: String, enum: ["GL", "SUPPLIER", "CUSTOMER"] },
    supplier_code: { type: String },
    supplier_name: { type: String },
    supplier_ref: { type: String },
    business_rn: { type: String },
    jombank_ref: { type: String },
    gst_no: { type: String },
    property_no: { type: String },
    customer_type: { type: String }, //enum: ["OWNER", "TENANT"]
    customer_name: { type: String },
    refund_type: { type: String }, //enum: ["DEPOSIT", "OTHER"]
    cheque_no: { type: String },
    cheque_date: { type: Date },
    description: { type: String },
    bank_charges: { type: Number },
    gst_amount: { type: Number },
    amount: { type: Number },
    tax_invoice_type: { type: String },
    tax_code: { type: String },
    item: [ItemSchema],
    remarks: { type: String },
    assign: { type: String },
    approved_amount: { type: Number },
    status: {
      type: String,
      enum: ["PENDING", "APPROVED", "REJECTED"],
      default: "PENDING",
    },
    is_active: { type: Boolean, default: true },
  },
  { timestamps: { createdAt: "createdAt", updatedAt: "updatedAt" } }
);

module.exports = mongoose.model("payment_voucher", PaymentVoucherSchema);
