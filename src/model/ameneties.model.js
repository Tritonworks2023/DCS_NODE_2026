const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Types.ObjectId;

const amenitiesSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management" },
  amenity_name: { type: String },
  order: { type: Number },
  number_of_slots: { type: Number },
  maximum_booking_time: { type: String },
  booking_configuration: {
    from_time: { type: String },
    to_time: { type: String },
    max_time_per_day: { type: Number },
    max_time_per_week: { type: Number },
    max_time_per_month: { type: Number },
    lapse_time: { type: Number },
  },
  icon: { type: String, default: "" },
  is_active: { type: Boolean, default: true },
  pdf_url: [],
});
amenitiesSchema.plugin(timestamps);

mongoose.model("amenities", amenitiesSchema);

module.exports = mongoose.model("amenities");
