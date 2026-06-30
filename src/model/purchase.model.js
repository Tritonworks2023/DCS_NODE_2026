const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const { purchaseStatus } = require("../utils");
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
const purchaseSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management" },
  requestor: { type: ObjectId },
  vendor_code: { type: String },
  items: [ItemSchema],
  totalCost: {
    type: Number,
    required: true,
    min: 0,
  },
  currency_type: { type: String,default: "RM" },
  status: {
    type: String,
    enum: [
      purchaseStatus.approved,
      purchaseStatus.pending,
      purchaseStatus.rejected,
    ],
    default: purchaseStatus.pending,
  },
  requestType: {
    type: String,
    enum: ["maintenance", "new purchase", "replacement"],
  },
  is_active: { type: Boolean, default: true },
});
purchaseSchema.plugin(timestamps);

mongoose.model("purchase", purchaseSchema);

module.exports = mongoose.model("purchase");
