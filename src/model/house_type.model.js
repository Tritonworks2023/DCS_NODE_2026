const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const houseTypeSchema = new mongoose.Schema({
  house_type: { type: String },
  is_active: { type: Boolean, default: true },
});
houseTypeSchema.plugin(timestamps);

mongoose.model("house_type", houseTypeSchema);

module.exports = mongoose.model("house_type");
