const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");

const productSchema = new mongoose.Schema({
  shopping_type: { type: mongoose.Types.ObjectId, ref: "shopping_type" },
  sub_shopping_type: {
    type: mongoose.Types.ObjectId,
    ref: "sub_shopping_type",
  },
  description: { type: String },
  is_active: { type: Boolean, default: true },
});
productSchema.plugin(timestamps);

mongoose.model("language", productSchema);

module.exports = mongoose.model("language");
