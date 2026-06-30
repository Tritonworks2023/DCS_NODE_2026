const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const subShoppingTypesSchema = new mongoose.Schema({
  shopping_type: { type: mongoose.Types.ObjectId, ref: "shopping_type" },
  sub_type: { type: String },
  url: { type: String },
  description: { type: String },
  is_active: { type: Boolean, default: true },
});
subShoppingTypesSchema.plugin(timestamps);

mongoose.model("sub_shopping_type", subShoppingTypesSchema);

module.exports = mongoose.model("sub_shopping_type");
