const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Types.ObjectId;

const homeMaintanenceSchema = new mongoose.Schema({
  community_id: { type: ObjectId },
  house_type: { type: ObjectId, ref: "house_type" },
  sq_feet: { type: Number },
  rate: { type: Number },
  is_active: { type: Boolean, default: true },
});
homeMaintanenceSchema.plugin(timestamps);

mongoose.model("home_maintanence_calculation", homeMaintanenceSchema);

module.exports = mongoose.model("home_maintanence_calculation");
