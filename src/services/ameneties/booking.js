const model = require("../../model/index");
const { errorMsg } = require("../../utils/message");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const moment = require("moment");
const { bookingStatus, qrcodeGenerator1 } = require("../../utils");

function calculateTotalHours(slot_time) {
  if (!slot_time || slot_time.length === 0) return 0;

  const sorted = slot_time.sort();
  const start = moment(sorted[0], "HH:mm");
  const end = moment(sorted[sorted.length - 1], "HH:mm").add(1, "hour");
  return moment.duration(end.diff(start)).asHours();
}

const createBooking = async (payload) => {
  console.log("payload.......", payload);

  const bookingDate = moment(payload.booking_date).startOf("day");
  const nextDate = moment(payload.booking_date).endOf("day").add(1, "second");

  const now = moment();
  const startOfDay = now.clone().startOf("day").toDate();
  const endOfDay = now.clone().endOf("day").toDate();
  const startOfWeek = now.clone().startOf("isoWeek").toDate();
  const endOfWeek = now.clone().endOf("isoWeek").toDate();

  // 🧩 Step 1: Get property no of the user
  const userInfo = await model.userMangemnetModel.findOne({
    _id: new ObjectId(payload.community_user_id),
  });
  if (!userInfo) {
    throw new Error(errorMsg.USER_NOT_FOUND);
  }

  // check whether user is dafaulter
  if (userInfo.is_defaulter) {
    throw new Error(errorMsg.DEFAULTERS_FACILITY_BOOKING_MSG);
  }

  // cant allow users to book facility if they time lapsed before

  const getFlatInfo = await model.flatManagementModel.findOne({
    _id: new ObjectId(userInfo.flat_id),
  });

  payload.unit_no = getFlatInfo.flat_no;

  const getLastTimeLapsedData = await model.amenityBookingModel
    .findOne({
      unit_no: payload.unit_no,
      is_auto_cancelled: true,
    })
    .sort({ booking_date: -1 });

  if (getLastTimeLapsedData) {
    if (now.diff(getLastTimeLapsedData.booking_date, "days") < 21) {
      throw new Error(errorMsg.FAILED_TO_TURN_UP_AFTER_BOOKING);
    } else {
      console.log("✅ 21 days passed — proceeding...");
    }
  }

  // 🧩 Step 2: Check slot availability
  const getAvailability = await model.amenityAvailabilityModel.aggregate([
    {
      $match: {
        community_id: new ObjectId(payload.community_id),
        amenity_id: new ObjectId(payload.amenity_id),
        date: { $gte: bookingDate.toDate(), $lt: nextDate.toDate() },
      },
    },
    {
      $addFields: {
        slot_timing: {
          $filter: {
            input: "$slot_timing",
            as: "slot",
            cond: {
              $and: [
                { $eq: ["$$slot.available", true] }, // ✅ Only include available slots
                {
                  $in: [
                    { $trim: { input: { $toString: "$$slot.slot_time" } } },
                    payload.slot_time,
                  ],
                },
              ],
            },
          },
        },
      },
    },
  ]);

  if (!getAvailability?.length || !getAvailability[0].slot_timing?.length) {
    throw new Error(errorMsg.NO_SLOTS_AVAILABLE_TO_BOOK);
  }

  // all available slots
  const availableSlots = getAvailability[0].slot_timing;

  // check if any slot is on hold
  const holdSlots = availableSlots.filter((slot) => slot.hold_status);

  if (holdSlots.length > 0) {
    throw new Error("Due To Peak Time, Try Booking later");
  }

  payload.slot_time = availableSlots
    .filter((s) => s.available)
    .map((s) => s.slot_time);

  // 🧩 Step 3: Check previous booking hours
  const dailyResult = await model.amenityBookingModel.aggregate([
    {
      $match: {
        unit_no: payload.unit_no,
        booking_time: { $gte: startOfDay, $lte: endOfDay },
      },
    },
    { $group: { _id: null, totalBookedHours: { $sum: "$total_hours" } } },
  ]);

  const dailyHours = dailyResult.length ? dailyResult[0].totalBookedHours : 0;
  if (dailyHours >= 2) {
    throw new Error("Daily booking limit of 2 hours exceeded");
  }

  const weeklyResult = await model.amenityBookingModel.aggregate([
    {
      $match: {
        unit_no: payload.unit_no,
        booking_time: { $gte: startOfWeek, $lte: endOfWeek },
      },
    },
    { $group: { _id: null, totalBookedHours: { $sum: "$total_hours" } } },
  ]);

  const weeklyHours = weeklyResult.length
    ? weeklyResult[0].totalBookedHours
    : 0;

  if (weeklyHours >= 6) {
    throw new Error("Weekly booking limit of 6 hours exceeded");
  }

  // When saving booking:
  const totalHours = calculateTotalHours(payload.slot_time);

  payload.total_hours = totalHours;

  // 🧩 Step 4: Create booking
  payload.booking_status = bookingStatus.booked;

  const newBooking = await model.amenityBookingModel.create({ ...payload });

  // Generate QR code (assuming your function returns a URL or base64 string)
  const qrData = `${newBooking._id}`; // or any unique identifier
  const qrCode = await qrcodeGenerator1(qrData); // your existing function

  // Update the booking with the generated QR code
  await model.amenityBookingModel.findByIdAndUpdate(newBooking._id, {
    qr: qrCode,
  });

  // 🧩 Step 5: Update slot availability in amenityAvailabilityModel
  await model.amenityAvailabilityModel.updateOne(
    {
      community_id: new ObjectId(payload.community_id),
      amenity_id: new ObjectId(payload.amenity_id),
      date: { $gte: bookingDate.toDate(), $lt: nextDate.toDate() },
    },
    {
      $set: {
        "slot_timing.$[elem].available": false,
      },
    },
    {
      arrayFilters: [{ "elem.slot_time": { $in: payload.slot_time } }],
    }
  );

  return newBooking;
};

module.exports = { createBooking };
