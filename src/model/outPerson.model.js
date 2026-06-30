const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const outPersonSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management" },
  role: { type: String },
  name: { type: String, required: true },
  documents: { type: Array, default: [] },
  phone_no: { type: String },
  email: { type: String, default: "" },
  photo: { type: String },
  created_by: {
    type: ObjectId,
  },
  entry_time:{ type: String, default: "" },
  exit_time: { type: String, default: "" },
  comments: { type: String, default: "" },
  assigned_to:{
     type: ObjectId
  },
  created_by_model: {
    type: String,
    required: true,
    enum: ["user", "employee_management"],
  },
  is_approved: { type: Boolean, default: false },
  is_active: { type: Boolean, default: true },
});
outPersonSchema.plugin(timestamps);

mongoose.model("out_persons", outPersonSchema);

module.exports = mongoose.model("out_persons", outPersonSchema);
