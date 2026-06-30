const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Schema.Types.ObjectId;

const vehicleSchema = new mongoose.Schema({
  communityId: { type: ObjectId, ref: "community_management" },
  user_id: { type: ObjectId, ref: "user" },
  vehicle_type: { type: String },
  vehicle_name: { type: String },
  vehicle_no: { type: String },
  vehicle_image: { type: String },
  is_active: { type: Boolean, default: true },
});
vehicleSchema.plugin(timestamps);

mongoose.model("vehicle_management", vehicleSchema);

module.exports = mongoose.model("vehicle_management");
