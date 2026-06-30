const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");

const checkListCategorySchema = new mongoose.Schema({
  community_id: { type: mongoose.Types.ObjectId },
  checklistCategory: { type: String },          // like preventive maintenance , resident forms
  is_active: { type: Boolean, default: true },
});
checkListCategorySchema.plugin(timestamps);

mongoose.model("checklist_category", checkListCategorySchema);

module.exports = mongoose.model("checklist_category");
