const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Types.ObjectId;

const amenitiesSlotSheduleSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management", required: true },
  amenity_id: { type: ObjectId, ref: "amenities", required: true },
  available_calendar: [
    {
      slot_time: { type: String },
      // availability: { type: Boolean, default: true },
    },
  ],
  is_active: { type: Boolean, default: true },
});
amenitiesSlotSheduleSchema.plugin(timestamps);

mongoose.model("amenity_slot_shedule", amenitiesSlotSheduleSchema);

module.exports = mongoose.model("amenity_slot_shedule");
