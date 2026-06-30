const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const parkingSchema = new mongoose.Schema({
  community_id: { type: ObjectId },
  number_of_parking_slots: { type: Number },
  terminology: { type: ObjectId, ref: "terminology" },
  sub_terminology: { type: ObjectId, ref: "sub_terminology" },
  tower: { type: String }, // select which tower the parking belongs to
  floor: { type: String }, // select which floor the parking belongs to
  flat_id: { type: ObjectId, ref: "flat_management" }, // reference to the flat management
  parking: [
    {
      parking_slot: { type: String },
      is_occupied: { type: Boolean, default: false },
      is_active: { type: Boolean, default: true },
    },
  ],
  is_active: { type: Boolean, default: true },
});
parkingSchema.plugin(timestamps);

mongoose.model("parking", parkingSchema);

module.exports = mongoose.model("parking");
