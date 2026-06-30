const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const accessControlSchema = new mongoose.Schema({
  community_id: { type: ObjectId, required: true },
  role_id: { type: ObjectId, ref: "user_type" },
  designation_id: { type: ObjectId, ref: "employee_designation", default: null },
  user_id: { type: ObjectId, ref: "users", default: null },
  access: [
    {
      value: { type: Boolean, default: false },
      icon: { type: String, default: "" },
      name: { type: String, default: "" },
    },
  ],
  is_active: { type: Boolean, default: true },
});
accessControlSchema.plugin(timestamps);

mongoose.model("access_control", accessControlSchema);

module.exports = mongoose.model("access_control");
