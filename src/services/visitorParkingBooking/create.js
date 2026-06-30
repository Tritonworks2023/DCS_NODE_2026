const model = require("../../model/index");
const moment = require("moment");
const {
  errorMsg,
  qrcodeGenerator1,
  bookingStatus,
  paymentStatus,
  service_account,
} = require("../../utils");
const { default: mongoose } = require("mongoose");
const { sendMessage } = require("../../helper");

const createVisitorParkingBooking = async (payload) => {
  // find if parking already booked
  // const isBooked = await model.visitorParkingBookingModel.findOne({
  //   // parking_no: payload.parking_no,
  //   booking_status: { $in: [bookingStatus.booked, bookingStatus.waiting] },
  //   $and: [
  //     { check_in_date: { $lt: payload.check_out_date } },
  //     { check_out_date: { $gt: payload.check_in_date } },
  //   ],
  // });

  // if (isBooked) {
  //   throw new Error(errorMsg.OVERNIGHT_PARKING_ALREADY_BOOKED);
  // }
  // Assuming your payload contains ISO or date strings:
  const checkIn = moment(payload.check_in_date).startOf("day");
  const checkOut = moment(payload.check_out_date).endOf("day");

  // 🧮 Calculate number of days (inclusive)
  const no_of_days = checkOut.diff(checkIn, "days") + 1;
  payload.no_of_days = no_of_days;
  payload.check_in_date = checkIn;
  payload.check_out_date = checkOut;
  console.log(payload, "payload in create visitor parking booking");

  if (Number(payload.charges) === 0) {
    payload.booking_status = bookingStatus.booked;
    payload.payment_status = paymentStatus.paid;
  }

  // payment gateway

  //qr
  payload._id = new mongoose.Types.ObjectId();
  const qr = await qrcodeGenerator1(
    JSON.stringify({
      _id: payload._id,
      level: payload.level,
      parking_no: payload.parking_no || "",
      vehicle_no: payload.vehicle_no,
    })
  );
  payload.qr = qr;

  const data = await model.visitorParkingBookingModel.create({ ...payload });

  if (data.booking_status === bookingStatus.booked) {
    const getDetails = await model.visitorParkingBookingModel
      .findOne({
        _id: new mongoose.Types.ObjectId(payload._id),
      })
      .populate("community_user_id");
    const notify = {
      fb_token: getDetails.community_user_id.fb_token,
      title: "📢 Visitor Parking Booking Confirmed",
      body: `Hi ${getDetails.community_user_id.resident_name}, your Parking booking for "${getDetails.visitor_name}" is confirmed.`,
    };

    await sendMessage(notify, service_account.CONNECT);
  }
  return data;
};
module.exports = { createVisitorParkingBooking };
