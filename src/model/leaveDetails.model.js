const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;

const leaveDetails = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management" },
  employee_id: { type: ObjectId, ref: "employee_management" },
  leave_code: {
    type: String,
    enum: ["AL", "EL", "MC", "UL", "CL", "RL", "URL", "ML", "OD", "OS"], // ml  for maternity leave
  },
  leave_year: { type: Number },
  from_date: { type: Date },
  to_date: { type: Date },
  no_of_days: { type: Number },
  reason: { type: String },
  applied_date: { type: Date, default: Date.now },
  level1_approval_status: {
    type: String,
    enum: ["PENDING", "APPROVED", "REJECTED", "CANCELLED"],
    default: "PENDING",
  },
  level2_approval_status: {
    type: String,
    enum: ["PENDING", "APPROVED", "REJECTED", "CANCELLED"],
  },
  level1_approver_designation: { type: ObjectId, ref: "employee_designation" },
  level2_approver_designation: { type: ObjectId, ref: "employee_designation" },
  level1_approved_by: { type: ObjectId, ref: "employee_designation" },
  level2_approved_by: { type: ObjectId, ref: "employee_designation" },
  approved_date: { type: Date },
  rejection_reason: { type: String },
  is_active: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

mongoose.model("leaves", leaveDetails);

module.exports = mongoose.model("leaves");
