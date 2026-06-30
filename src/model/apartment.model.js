const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const apartmentSchema = new mongoose.Schema({
  name: { type: String },
  no_of_blocks: { type: Number },
  built_year: { type: Number },
  address: { type: String },
  is_active: { type: Boolean, default: true },
});
apartmentSchema.plugin(timestamps);

mongoose.model("apartment", apartmentSchema);

module.exports = mongoose.model("apartment");
