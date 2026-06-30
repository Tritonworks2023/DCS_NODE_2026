const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");

const checkListSubCategorySchema = new mongoose.Schema({
  community_id: { type: mongoose.Types.ObjectId },
  checklistCategory: { type: mongoose.Types.ObjectId },
  title: { type: String },       // elevator checklist, tenant change of address, booking forms
  is_active: { type: Boolean, default: true },
});
checkListSubCategorySchema.plugin(timestamps);

mongoose.model("checklist_sub_category", checkListSubCategorySchema);

module.exports = mongoose.model("checklist_sub_category");
