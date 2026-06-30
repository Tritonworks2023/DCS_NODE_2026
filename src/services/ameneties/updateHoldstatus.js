const model = require("../../model/index");
const mongoose = require("mongoose");
const moment = require("moment");

const updateHoldStatus = async (payload) => {
  const startDate = moment(payload.date).startOf("days");
  const endOfDate = moment(payload.date).endOf("days");
  const data = await model.amenityAvailabilityModel.updateOne(
    {
      amenity_id: new mongoose.Types.ObjectId(payload.amenity_id),
      community_id: new mongoose.Types.ObjectId(payload.community_id),
      "slot_timing._id": new mongoose.Types.ObjectId(payload.slot_id),
      date: { $gte: startDate, $lt: endOfDate },
    }, // ensure ObjectId match
    {
      $set: {
        "slot_timing.$.hold_status": payload.hold,
        "slot_timing.$.hold_time": new Date(), // better than Date.now() for Date type
      },
    }
  );

  if (data.matchedCount === 0) {
    console.warn("⚠️ No matching asset found for ID:", payload.slot_id);
  }

  return data;
};
module.exports = { updateHoldStatus };
