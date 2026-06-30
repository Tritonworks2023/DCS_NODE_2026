const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const billPlzCallbackSchema = new mongoose.Schema({
  id: { type: String, required: true, index: true }, // Bill ID
  collection_id: { type: String, required: true },
  paid: { type: String, enum: ["true", "false"], required: true }, // comes as string
  state: {
    type: String,
    enum: ["due", "paid", "overdue", "failed"],
    required: true,
  },

  amount: { type: Number, required: true }, // in sen (10000 = RM100.00)
  paid_amount: { type: Number, default: 0 },
  due_at: { type: Date },
  paid_at: { type: Date },

  email: { type: String },
  mobile: { type: String },
  name: { type: String },

  reference_1_label: { type: String },
  reference_1: { type: String },
  reference_2_label: { type: String },
  reference_2: { type: String },

  redirect_url: { type: String },
  callback_url: { type: String },
  description: { type: String },

  // Billplz security
  x_signature: { type: String, required: true },

  // Optional system field
  verified: { type: Boolean, default: false }, // true if HMAC verified
});
billPlzCallbackSchema.plugin(timestamps);

mongoose.model("billplz_callback", billPlzCallbackSchema);

module.exports = mongoose.model("billplz_callback");
