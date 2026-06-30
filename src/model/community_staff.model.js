const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const communityStaffSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management" },
  staff_name: { type: String },
  staff_phone_no: { type: String },
  staff_photo: { type: String },
  staff_type: { type: ObjectId },
  staff_address: { type: String },
  staff_documents: [{ doc_type: { type: String }, url: { type: String } }],
  staff_qr: { type: String },
  is_active: { type: Boolean, default: true },
});
communityStaffSchema.plugin(timestamps);

mongoose.model("community_staff", communityStaffSchema);

module.exports = mongoose.model("community_staff");
