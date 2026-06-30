const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Schema.Types.ObjectId;

const terminologySchema = new mongoose.Schema({
  // communityId: { type: ObjectId, ref: "community_management" },
  terminology_name: { type: String },
  is_active: { type: Boolean, default: true },
});
terminologySchema.plugin(timestamps);

mongoose.model("terminology", terminologySchema);

module.exports = mongoose.model("terminology");
