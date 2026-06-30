const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Types.ObjectId;
const { bookingStatus } = require("../utils/enum");

const amenityBookingSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management", required: true },
  amenity_id: { type: ObjectId, ref: "amenities", required: true },
  community_user_id: { type: ObjectId, ref: "user", required: true },
  unit_no: { type: String, default: "" },
  number_of_slots: { type: Number },
  slot_time: [],
  total_hours: { type: Number },
  booking_date: { type: Date, required: true },
  booking_id: { type: String },
  booking_status: {
    type: String,
    enum: [
      bookingStatus.booked,
      bookingStatus.cancelled,
      bookingStatus.waiting,
    ],
    default: bookingStatus.waiting,
  },
  qr: { type: String },
  is_auto_cancelled: { type: Boolean, default: false },
  cancelled_reason: { type: String },
  is_appeared: { type: Boolean, default: false }, // used to auto cancel booking if no one arrives after 10 min
  scanned_by: { type: ObjectId, ref: "employee_management" },
  is_active: { type: Boolean, default: true },
  is_reminder_sent: { type: Boolean, default: false },
});
amenityBookingSchema.plugin(timestamps);

mongoose.model("amenity_booking", amenityBookingSchema);

module.exports = mongoose.model("amenity_booking");
