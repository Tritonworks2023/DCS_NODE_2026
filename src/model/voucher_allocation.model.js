const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const voucherAllocationSchema = new mongoose.Schema(
  {
    community_id: {
      type: ObjectId,
      ref: "community_management",
      required: true,
    },

    voucher_id: { type: ObjectId, ref: "payment_voucher", required: true },
    voucher_seq: { type: String },

    // Supports both Debit Note & Credit Note
    note_id: { type: ObjectId, ref: "debit_credit_entry", required: true },

    note_type: {
      type: String,
      enum: ["DEBIT", "CREDIT"],
      required: true,
    },

    apply_amount: { type: Number, required: true },

    balance: { type: Number, required: true },

    is_active: { type: Boolean, default: true },
  },
  { timestamps: true }
);
// voucherAllocationSchema.plugin(timestamps);

mongoose.model("voucher_allocation", voucherAllocationSchema);

module.exports = mongoose.model("voucher_allocation");
