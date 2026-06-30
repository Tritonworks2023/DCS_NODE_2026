const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Schema.Types.ObjectId;
const userSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management", index: true },
  resident_name: { type: String },
  identification_no: { type: String },
  password: { type: String },
  resident_contact_no: { type: String, index: true },
  country_code: { type: String, default: "+60" }, // Default to +60 if not provided
  resident_location: { type: String },
  pincode: { type: Number },
  building_terminology: { type: ObjectId },
  flat_id: { type: ObjectId, ref: "flat_management" },
  parking_slot: { type: ObjectId },
  user_type: { type: ObjectId, ref: "user_type" },
  // occupancy_type: { type: ObjectId },
  role: { type: ObjectId, ref: "role" },
  house_type: { type: ObjectId, ref: "house_type" },
  date_of_moving_in: { type: Date },
  date_of_registration: { type: Date },
  date_of_moving_out: { type: Date },
  document_id: { type: ObjectId, ref: "documents" },
  residency_status: { type: Boolean, default: false },
  createdBy: { type: ObjectId, ref: "user" },
  relation_type: { type: String },
  is_community_admin: { type: Boolean, default: false },
  is_commitee_member: { type: Boolean, default: false },
  profile_image: { type: String },
  fb_token: { type: String, default: "" },
  contract_end_date: { type: Date },
  email: { type: String },
  is_active: { type: Boolean, default: true },
  parking_slot_id: { type: ObjectId, ref: "parking" },

  // added based on armani data
  owner_info: { type: ObjectId },
  owner_details: {},
  identification_number: { type: String },
  tax_identification_number: { type: String },
  agreement_start_date: { type: Date }, //if user is tenant
  agreement_end_date: { type: Date }, //if user is tenant
  nationality: { type: String },
  additional_info: {},
  login_first_time: { type: Boolean, default: true },
  is_defaulter: { type: Boolean, default: false }, // used for amenity booking
  nuveq_id: { type: Number, default: 0 },
  id_admin_approved: { type: Boolean, default: true }, // used to validate family member
  door_qr_code: { type: String, default: "" },
});
userSchema.plugin(timestamps);

mongoose.model("user", userSchema);

module.exports = mongoose.model("user");
