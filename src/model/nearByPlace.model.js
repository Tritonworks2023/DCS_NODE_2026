const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");

const timingSchema = new mongoose.Schema({
  day: { type: String, required: true },  // e.g., "Monday", "Tuesday"
  is_open: { type: Boolean, default: false },
  opening_time: { type: String, default: "" },  // e.g., "09:00 AM"
  closing_time: { type: String, default: "" },  // e.g., "06:00 PM"
});

const nearByPlaceSchema = new mongoose.Schema({
  category: { type: mongoose.Types.ObjectId, ref: "near_by_category" },
  sub_category: { type: mongoose.Types.ObjectId, ref: "near_by_sub_category" },
  image: [{ type: String }],
  name: { type: String },
  description: { type: String },
  menu: [{ menu_type: { type: String }, url: [] }],
  rating: { type: Number },
  address: { type: String },
  pincode: { type: Number },
  contact_number: { type: Number },
  email: { type: String },
  social_media: [
    {
      platform: { type: String },
      url: { type: String },
    },
  ],
   timing_detail: [timingSchema],
  amenities: [{ type: String }],
 timings: { type: String, default: "" },

  additional_info: { type: String },
  is_active: { type: Boolean, default: true },

  // new keys 
 features: [{ type: String }],
 cusines_meal_type: [{ type: String }],
 pdf: { type: String },
 service_offered: [{ type: String }],

});
nearByPlaceSchema.plugin(timestamps);

mongoose.model("near_by_places", nearByPlaceSchema);

module.exports = mongoose.model("near_by_places");
