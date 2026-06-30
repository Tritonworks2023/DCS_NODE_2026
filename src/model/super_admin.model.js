const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Schema.Types.ObjectId;
const bcrypt = require("bcrypt")

const superAdminSchema = new mongoose.Schema({
  // community_id: { type: ObjectId, ref: "community_management" },
  name: { type: String },
  password: { type: String },
  contact_no: { type: String },
  location: { type: String },
  pincode: { type: Number },
  // user_type: { type: ObjectId, ref: "user_type" },
  role: { type: String, enum: ["SUPER ADMIN"], default: "SUPER ADMIN" },
  profile_image: { type: String },
  fb_token: { type: String, default: "" },
  email: { type: String },
  subscription: { type: ObjectId },
  is_active: { type: Boolean, default: true },
});
superAdminSchema.plugin(timestamps);

superAdminSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
})

mongoose.model("super_admin", superAdminSchema);

module.exports = mongoose.model("super_admin");
