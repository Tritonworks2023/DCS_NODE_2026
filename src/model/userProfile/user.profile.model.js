const mongoose = require("mongoose");
const ObjectId = mongoose.Schema.Types.ObjectId;

// Define sub-schema for flat_location
const FlatLocationSchema = new mongoose.Schema({
  appartmentName: { type: String },
  street: { type: String },
  city: { type: String },
  state: { type: String },
  postal_code: { type: String },
  country: { type: String },
  coordinates: {
    latitude: { type: String },
    longitude: { type: String },
  },
}, {_id:false, __v: false});

// Define main profile schema
const ProfileSchema = new mongoose.Schema({
  username: { type: String },
  address: { type: String },
  phone_number: { type: String },
  phone_number1: { type: String },
  appartment_id: { type: ObjectId, ref: "apartments" },
  profileImage: { type: String },
  profileStatus:{
    type: String,
    enum: ["Active", "InActive", "Deleted"],
    default: "Active",
  },
  flat_location: { type: FlatLocationSchema }, // Use the sub-schema here
});

// Pre-save hook to prevent duplicate model registration
// ProfileSchema.pre("save", async function (next) {
//   const modelExists = mongoose.models[this.constructor.modelName];
//   if (!modelExists) {
//     mongoose.model(this.constructor.modelName, ProfileSchema);
//   }
//   next();
// });

var ProfileModels = mongoose.model("userprofileModel", ProfileSchema);

module.exports = ProfileModels;


