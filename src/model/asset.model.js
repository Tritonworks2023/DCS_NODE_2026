const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const { ref } = require("pdfkit");
const ObjectId = mongoose.Types.ObjectId;

const assetsSchema = new mongoose.Schema({
  community_id: { type: ObjectId },
  asset_name: { type: String },
  asset_tag: { type: String },
  asset_category: { type: ObjectId, ref: "asset_category" },
  brand: { type: String },
  location: { type: ObjectId, ref: "community_location" },
  date_of_purchase: { type: Date },
  cost: { type: Number },
  unit: { type: Number },
  invoice_document: { type: [String] },
  description: { type: String },
  amc_start_date: { type: Date },
  amc_end_date: { type: Date },
  amc_period: { type: Number },
  amc_document: [],
  qrcode: { type: String },
  image: { type: String, default: "" },
  is_active: { type: Boolean, default: true },
});
assetsSchema.plugin(timestamps);

mongoose.model("assets", assetsSchema);

module.exports = mongoose.model("assets");
