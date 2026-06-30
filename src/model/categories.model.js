const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const categorySchema = new mongoose.Schema({
  type: { type: String },
  is_active: { type: Boolean, default: true },
});
categorySchema.plugin(timestamps);

mongoose.model("category", categorySchema);

module.exports = mongoose.model("category");
