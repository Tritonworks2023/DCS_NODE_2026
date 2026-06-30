const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const citySchema = new mongoose.Schema({
  country_id: { type: ObjectId, ref: "master_country" },
  state_id: { type: ObjectId, ref: "master_state" },
  city_name: { type: String },
  is_active: { type: Boolean, default: true },
});
citySchema.plugin(timestamps);

mongoose.model("master_city", citySchema);

module.exports = mongoose.model("master_city");
