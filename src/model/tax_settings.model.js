const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const taxSettingsSchema = new mongoose.Schema({
  country_id: { type: ObjectId, ref: "master_country" },
  tax_name: { type: String },
  tax_rate: { type: Number },
  tax_type: { type: String },
  effective_date: { type: Date },
  expiry_date: { type: Date },
  applicability: { type: String },
  is_active: { type: Boolean, default: true },
});
taxSettingsSchema.plugin(timestamps);

mongoose.model("tax_settings", taxSettingsSchema);

module.exports = mongoose.model("tax_settings");
