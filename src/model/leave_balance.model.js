const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;

const leaveBalanceSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management" },
  employee_id: { type: ObjectId, ref: "employee_management" },
  leave_code: {
    type: String,
    enum: ["AL", "EL", "MC", "UL", "CL", "RL", "URL", "ML"], // ml  for maternity leave
  },
  leave_year: { type: Number },
  total_leaves: { type: Number },
  available_leaves: { type: Number },
  is_active: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

mongoose.model("leave_balance", leaveBalanceSchema);

module.exports = mongoose.model("leave_balance");
