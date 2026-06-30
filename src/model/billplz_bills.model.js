const mongoose = require("mongoose");
const { Schema } = mongoose;

const billplzBillSchema = new Schema({
  community_id: { type: mongoose.Types.ObjectId, ref: "community_management" },
  id: { type: String, required: true, unique: true }, // Billplz bill ID
  collection_id: { type: String, required: true },
  paid: { type: Boolean, default: false },
  state: {
    type: String,
    enum: ["due", "paid", "overdue", "expired"],
    default: "due",
  },
  amount: { type: Number, required: true }, // Amount in cents (e.g., 100 = RM1.00)
  paid_amount: { type: Number, default: 0 },
  due_at: { type: Date },
  paid_at: { type: Date, default: null },
  email: { type: String },
  mobile: { type: String, default: null },
  name: { type: String },
  description: { type: String },
  reference_1_label: { type: String },
  reference_1: { type: String, default: null },
  reference_2_label: { type: String },
  reference_2: { type: String, default: null },
  url: { type: String },
  redirect_url: { type: String },
  callback_url: { type: String },

  // Optional: associate with internal records like booking, user, etc.
  related_module: {
    type: String,
    // enum: ["amenity", "over_night_parking", "bills"],
    default: "",
  },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },
});

//export default mongoose.model("billplz_bill", billplzBillSchema);

mongoose.model("billplz_bill", billplzBillSchema);

module.exports = mongoose.model("billplz_bill");
