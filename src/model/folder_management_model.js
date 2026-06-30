const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Types.ObjectId;

const folderSchema = new mongoose.Schema({
  community_id: { type: ObjectId },
  folder_type: { type: String, enum: ["Personal", "Community"] },
  view_to: [mongoose.Schema.Types.ObjectId],
  folder_name: { type: String },
  folder_url: { type: Array },
  created_by: { type: ObjectId },
  is_active: { type: Boolean, default: true },
});
folderSchema.plugin(timestamps);

mongoose.model("folder_management", folderSchema);

module.exports = mongoose.model("folder_management");
