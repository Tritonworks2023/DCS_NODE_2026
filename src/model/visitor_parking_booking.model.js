const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const { bookingStatus, paymentStatus } = require("../utils");

// assign created parking slots to users
const visitorParkingBookingSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management" }, // reference to the community
  community_user_id: { type: ObjectId, ref: "user" },
  visitor_name: { type: String },
  vehicle_no: { type: String },
  contact_no: { type: String },
  country_code: { type: String },
  level: { type: String }, // reference to the user who owns the parking
  parking_no: { type: String },
  check_in_date: { type: Date },
  check_out_date: { type: Date },
  no_of_days: { type: Number },
  total_hours: { type: Number },
  charges: { type: Number },
  booking_status: {
    type: String,
    enum: [
      bookingStatus.booked,
      bookingStatus.cancelled,
      bookingStatus.waiting,
    ],
    default: bookingStatus.waiting,
  },
  payment_status: {
    type: String,
    enum: [paymentStatus.paid, paymentStatus.not_paid, paymentStatus.pending],
    default: paymentStatus.pending,
  },
  payment_ref_id: { type: String, default: "" },
  qr: { type: String },
  scanned_by: { type: ObjectId, ref: "employee_management" },
  billplz_id: { type: String },
  is_active: { type: Boolean, default: true },
  is_entered: { type: Boolean, default: false },
  is_exited: { type: Boolean, default: false },
});
visitorParkingBookingSchema.plugin(timestamps);

mongoose.model("visitor_parking_booking", visitorParkingBookingSchema);

module.exports = mongoose.model("visitor_parking_booking");
