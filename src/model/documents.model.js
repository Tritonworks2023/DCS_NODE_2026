const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Types.ObjectId;

const documentSchema = new mongoose.Schema({
  community_id: { type: ObjectId },
  document_type: { type: String },
  document_url: { type: Array },
  user_id: { type: ObjectId },
});
documentSchema.plugin(timestamps);

mongoose.model("documents", documentSchema);

module.exports = mongoose.model("documents");
