const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Schema.Types.ObjectId;
const newEnquirySchema = new mongoose.Schema({
  community_name: { type: String },
  name: { type: String },
  contact_no: { type: String },
  location: { type: String },
  pincode: { type: Number },
  email: { type: String },
});
newEnquirySchema.plugin(timestamps);

mongoose.model("newEnquiry", newEnquirySchema);

module.exports = mongoose.model("newEnquiry");
