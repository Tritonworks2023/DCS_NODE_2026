const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const flatManagementSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management" },
  terminology: { type: ObjectId, ref: "terminology" },
  sub_terminology_id: { type: ObjectId, ref: "sub_terminology" },
  terminology_no: { type: String },
  sub_terminology_no: { type: String },
  floor_no: { type: String },
  no_of_flat: { type: Number },
  // number_of_parking_slots: { type: Number },
  flat_no: { type: String },
  build_up_area: { type: String }, // in sqft
  is_occupied: { type: Boolean, default: false },
  // parking: [{ parking_slot: { type: String }, is_occupied: { type: Boolean } }],
  is_active: { type: Boolean, default: true },
});
flatManagementSchema.plugin(timestamps);

mongoose.model("flat_management", flatManagementSchema);

module.exports = mongoose.model("flat_management");
