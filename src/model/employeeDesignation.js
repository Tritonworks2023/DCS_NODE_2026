const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const employeeDesignationSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management" },
  is_active: { type: Boolean, default: true },
  designation: { type: String, required: true },
  user_type: { type: ObjectId, ref: "user_type" },
});
employeeDesignationSchema.plugin(timestamps);

mongoose.model("employee_designation", employeeDesignationSchema);

module.exports = mongoose.model("employee_designation");
