const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const countrySchema = new mongoose.Schema({
  country_name: { type: String },
  country_code: { type: String,default: "+60" }, // Default to +60 if not provided
  is_active: { type: Boolean, default: true },
});
countrySchema.plugin(timestamps);

mongoose.model("master_countries", countrySchema);

module.exports = mongoose.model("master_countries");
