const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const shoppingTypesSchema = new mongoose.Schema({
  type: { type: String },
  description: { type: String },
  url: { type: String },
  is_active: { type: Boolean, default: true },
});
shoppingTypesSchema.plugin(timestamps);

mongoose.model("shopping_type", shoppingTypesSchema);

module.exports = mongoose.model("shopping_type");
