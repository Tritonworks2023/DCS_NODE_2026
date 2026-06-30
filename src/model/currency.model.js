const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const currencySchema = new mongoose.Schema({
  country_name: { type: String },
  currency_code: { type: String },
  is_active: { type: Boolean, default: true },
});
currencySchema.plugin(timestamps);

mongoose.model("currency", currencySchema);

module.exports = mongoose.model("currency");
