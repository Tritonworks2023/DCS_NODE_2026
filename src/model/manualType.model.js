const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const manualSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community" },
  manual_type: { type: ObjectId, ref: "manual_type" }, // Forms, Checklist, Inspection
  is_active: { type: Boolean, default: true },
});
manualSchema.plugin(timestamps);

mongoose.model("manual_type", manualSchema);

module.exports = mongoose.model("manual_type");
