const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const stateSchema = new mongoose.Schema({
  country_id: { type: ObjectId, ref: "master_country" },
  state_name: { type: String },
  is_active: { type: Boolean, default: true },
});
stateSchema.plugin(timestamps);

mongoose.model("master_state", stateSchema);

module.exports = mongoose.model("master_state");
