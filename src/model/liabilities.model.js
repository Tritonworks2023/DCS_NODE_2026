const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Types.ObjectId;

const liabilitiesSchema = new mongoose.Schema({
  community_id: { type: ObjectId },
  liability_name: { type: String, required: true },
  amount: { type: Number, required: true, default: 0 },
  is_active: { type: Boolean, default: true },
});
liabilitiesSchema.plugin(timestamps);

mongoose.model("liability", liabilitiesSchema);

module.exports = mongoose.model("liability");
