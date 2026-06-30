const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");

// assign created parking slots to users
const visitorParkingSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management" }, // reference to the community
  level: { type: String }, // reference to the user who owns the parking
  car_parking_no: { type: String },
  bicycle_parking_no: { type: String },
  is_active: { type: Boolean, default: true },
});
visitorParkingSchema.plugin(timestamps);

mongoose.model("visitor_parking", visitorParkingSchema);

module.exports = mongoose.model("visitor_parking");
