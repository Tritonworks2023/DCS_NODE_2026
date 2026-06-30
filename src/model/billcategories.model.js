const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const billCategorySchema = new mongoose.Schema({
  type: { type: String },
  is_active: { type: Boolean, default: true },
});
billCategorySchema.plugin(timestamps);

mongoose.model("bill_categories", billCategorySchema);

module.exports = mongoose.model("bill_categories");
