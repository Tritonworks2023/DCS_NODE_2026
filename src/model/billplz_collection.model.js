const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const billplzCollection = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_management" },
  collection_id: { type: String },
  collection_name: { type: String },
  is_active: { type: Boolean, default: true },
});
billplzCollection.plugin(timestamps);

mongoose.model("billplz_collection", billplzCollection);

module.exports = mongoose.model("billplz_collection");
