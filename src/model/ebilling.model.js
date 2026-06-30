const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ebillingSchema = new mongoose.Schema({
  community_id: { type: mongoose.Types.ObjectId, ref: "community_management" },
  user_id: { type: mongoose.Types.ObjectId, ref: "user" },
  card: { type: String },
  expiry_date: { type: Date },
  is_active: { type: Boolean, default: true },
});
ebillingSchema.plugin(timestamps);

mongoose.model("ebilling", ebillingSchema);

module.exports = mongoose.model("ebilling");
