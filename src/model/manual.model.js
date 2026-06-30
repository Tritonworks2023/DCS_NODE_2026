const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const manualSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community" },
  user_type: [],
  manual_type: { type: ObjectId, ref: "manual_type" },
  title: { type: String },
  url: { type: String },
  is_active: { type: Boolean, default: true },
});
manualSchema.plugin(timestamps);

mongoose.model("manual", manualSchema);

module.exports = mongoose.model("manual");
