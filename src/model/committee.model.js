const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Types.ObjectId;

const committeeSchema = new mongoose.Schema({
  community_id: { type: ObjectId,required:true },
  name: { type: String ,required:true},
  email: { type: String },
  country_code: { type: String, default: "+60" }, // Default to +60 if not provided
  phone: { type: String },
  position: { type: String },
  image: { type: String },
  is_active: { type: Boolean, default: true },
});
committeeSchema.plugin(timestamps);

mongoose.model("committee_members", committeeSchema);

module.exports = mongoose.model("committee_members");
