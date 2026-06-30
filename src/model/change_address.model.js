const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Types.ObjectId;

const changeAddressFormSchema = new mongoose.Schema({
  current_unit: { type: String },
  unit_to_change: { type: String },
  address: { type: String },
  effective_date: { type: Date },
  applied_date: { type: Date, default: Date.now },
  contact_no: { type: String, trim: true },
  email: { type: String },
  assigned_to: { type: ObjectId, ref: "employee_management" },
  community_id: { type: ObjectId, ref: "community_management" },
  community_user_id: { type: ObjectId, ref: "user" },
  ic_or_passport_no: { type: String, trim: true },
  status: {
    type: String,
    enum: ["APPROVED", "PENDING", "CANCELLED"],
    default: "PENDING",
  },
  country_code: { type: String },
  is_active: { type: Boolean, default: true },
});
changeAddressFormSchema.plugin(timestamps);

mongoose.model("change_address_form", changeAddressFormSchema);

module.exports = mongoose.model("change_address_form");
