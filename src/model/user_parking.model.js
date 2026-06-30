const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");

// assign created parking slots to users
const userParkingSchema = new mongoose.Schema({
  community_id: { type: ObjectId ,ref: "community_management" }, // reference to the community
  user_id: { type: ObjectId, ref: "user" }, // reference to the user who owns the parking
  parking_id: { type: ObjectId, ref: "parking" },
  is_active: { type: Boolean, default: true },
});
userParkingSchema.plugin(timestamps);

mongoose.model("user_parking", userParkingSchema);

module.exports = mongoose.model("user_parking");
