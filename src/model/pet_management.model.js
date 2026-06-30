const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const petSchema = new mongoose.Schema({
  communityId: { type: ObjectId, ref: "community_management" },
  user_id: { type: ObjectId, ref: "user" },
  pet_type: { type: String },
  pet_name: { type: String },
  pet_image: { type: String },
  is_active: { type: Boolean, default: true },
});
petSchema.plugin(timestamps);

mongoose.model("pet_management", petSchema);

module.exports = mongoose.model("pet_management");
