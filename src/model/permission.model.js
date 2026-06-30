const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Types.ObjectId;

const permissionSchema = new mongoose.Schema({
  community_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "community_management",
  },
  employee_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "employee_management",
    required: true,
  },
  reason: { type: String },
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
  rejection_reason: { type: String },
  PERMISSIONDATE: { type: Date, required: true, index: true },
  FROMTIME: { type: String, required: true, index: true },
  TOTIME: { type: String, required: true, index: true },
  DURATION: { type: String },
  ENTRYBY: { type: String },
  ENTRYDT: { type: Date, default: Date.now },
  SANCDT: { type: Date, default: Date.now },
  is_active: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("permission", permissionSchema);
