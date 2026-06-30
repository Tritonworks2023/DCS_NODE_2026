const model = require("../../model/index");
const mongoose = require("mongoose");

const updateBooking = async (id, payload) => {
  let data;
  if (payload.is_self_cancelled) {
    // 3️⃣ Free the slot(s) back in amenityAvailabilityModel
    const getBooking = await model.amenityBookingModel.findOne({
      _id: new mongoose.Types.ObjectId(id),
    });
    data = await model.amenityBookingModel.findOneAndUpdate(
      { _id: id },
      { ...payload }
    );
    await model.amenityAvailabilityModel.updateOne(
      {
        date: {
          $gte: new Date(getBooking.booking_date),
          $lte: new Date(getBooking.booking_date),
        },
      },
      {
        $set: {
          "slot_timing.$[elem].available": true,
          "slot_timing.$[elem].hold_status": false,
          "slot_timing.$[elem].booked_by": null,
        },
      },
      {
        arrayFilters: [{ "elem.slot_time": { $in: getBooking.slot_time } }],
      }
    );
  } else {
    data = await model.amenityBookingModel.findOneAndUpdate(
      { _id: id },
      { ...payload }
    );
  }

  return data;

  return data;
};
module.exports = { updateBooking };
