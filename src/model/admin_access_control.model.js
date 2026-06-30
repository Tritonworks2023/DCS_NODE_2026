const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const adminAccessControlSchema = new mongoose.Schema({
  community_id: { type: ObjectId, required: true },
  role_id: { type: ObjectId, ref: "user_type" },
  designation_id: {
    type: ObjectId,
    ref: "employee_designation",
    default: null,
  },
  user_id: { type: ObjectId, ref: "users", default: null },
  access: [
    {
      value: { type: Boolean, default: false },
      icon: { type: String, default: "" },
      main_activity: { type: String, default: "" },
      sub_activity: { type: Array, default: "" },
    },
  ],
  is_active: { type: Boolean, default: true },
});
adminAccessControlSchema.plugin(timestamps);

mongoose.model("admin_access_control", adminAccessControlSchema);

module.exports = mongoose.model("admin_access_control");
