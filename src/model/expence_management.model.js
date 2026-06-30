const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Types.ObjectId;

// items

const ItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  quantity: {
    type: Number,
    required: true,
    min: 1,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
});
const expenceSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management" },
  items: [ItemSchema],
  totalCost: {
    type: Number,
    required: true,
    min: 0,
  },
  payment_status: {
    type: String,
    enum: ["paid", "not paid"],
    default: "not paid",
  },
  bill_url: [],
  is_active: { type: Boolean, default: true },
});
expenceSchema.plugin(timestamps);

mongoose.model("expences", expenceSchema);

module.exports = mongoose.model("expences");
