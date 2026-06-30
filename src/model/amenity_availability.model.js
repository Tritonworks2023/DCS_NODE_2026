const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Types.ObjectId;

const amenitiesAvailabilitySchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management" },
  amenity_id: { type: ObjectId, ref: "amenities" },
  date: { type: Date },
  slot_timing: [
    {
      slot_time: { type: String },
      available: { type: Boolean, default: true },
      person_count: { type: Number, default: 0 },
      hold_status: { type: Boolean, default: false },
      hold_time: { type: Date, default: null },
    },
  ],
  is_active: { type: Boolean, default: true },
});
amenitiesAvailabilitySchema.plugin(timestamps);

mongoose.model("amenity_availability", amenitiesAvailabilitySchema);

module.exports = mongoose.model("amenity_availability");
