const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const { paymentStatus } = require("../utils");
const objectId = mongoose.Schema.ObjectId;
const checkListSchema = new mongoose.Schema({
  community_id: { type: objectId, ref: "community_management" },
  community_user_id: { type: objectId, ref: "user", default: null },
  vendor_id: { type: objectId, ref: "security_management", default: null },
  checklist_category: { type: objectId, ref: "checklist_category" },
  checklist_sub_category: { type: objectId, ref: "checklist_sub_category" },
  checklist_title_id: { type: objectId, ref: "checklist_title_code" },
  checklist_title: { type: String },
  checklist_code: { type: String },
  lift_no: { type: String, default: "" },
  pma_no: { type: String, default: "" }, // safety certification number
  maintenance_code: { type: String, default: "" },
  location: { type: String, default: "" },
  service_seq_no: { type: String, default: "" }, // should auto generate
  date: { type: Date, default: null }, // need to add KL time zone while creating
  start_date: { type: Date, default: null },
  end_date: { type: Date, default: null },
  mechanic_info: [
    {
      name: { type: String },
      contact_no: { type: String },
      signature: { type: String },
    },
  ], // outsiders
  employee_id: { type: objectId, ref: "employee_management", default: null }, // armanee users
  assigned_to_designation: {
    type: objectId,
    ref: "employee_designation",
    default: null,
  },
  approval_authority_designation: {
    type: objectId,
    ref: "employee_designation",
    default: null,
  },
  approved_by: { type: objectId, ref: "employee_management", default: null },
  supervisor_name: { type: String, default: "" },
  supervisor_signature: { type: String, default: "" }, // armanee user
  materials_used: [
    { name: { type: String }, qty: { type: String }, cost: { type: String } },
  ],
  images: [],
  remarks: { type: String, default: "" },
  period_of_maintenance: { type: String, default: "M" }, // annual, monthly, yearly
  checklist_data: [],
  status: {
    type: String,
    enum: [
      "APPROVED",
      "PENDING",
      "WAITING FOR APPROVAL",
      "REJECTED",
      "CANCELLED",
    ],
    default: "PENDING",
  }, // APPROVED, REJECTED, PENDING
  amount_charged: { type: Number, default: 0 },
  payment_status: {
    type: String,
    enum: [paymentStatus.paid, paymentStatus.not_paid],
    default: paymentStatus.not_paid,
  },
  billplz_bill_id: { type: String, default: "" },
  is_active: { type: Boolean, default: true },
});
checkListSchema.plugin(timestamps);

mongoose.model("submitted_checklist", checkListSchema);

module.exports = mongoose.model("submitted_checklist");
