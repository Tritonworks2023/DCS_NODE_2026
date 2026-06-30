const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Types.ObjectId;

const bannerSchema = new mongoose.Schema({
  image: { type: String },
  title: { type: String },
  banner_view: [mongoose.Schema.Types.ObjectId],
  community_id: { type: ObjectId, ref: "community_management" },
  external_link: { type: String },
  is_active: { type: Boolean, default: true },
});
bannerSchema.plugin(timestamps);

mongoose.model("banner", bannerSchema);

module.exports = mongoose.model("banner");
