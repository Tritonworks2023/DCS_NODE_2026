const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");

const checkListTitleSchema = new mongoose.Schema({
  community_id: { type: mongoose.Types.ObjectId },
  checklistCategory: { type: mongoose.Types.ObjectId },
  checklistSubCategory: { type: mongoose.Types.ObjectId },
  title: { type: String }, // toshiba maintenance , eita maintenance
  code: { type: String }, // TOSHIBA-01-001
  note: { type: String }, // add any warning and terms and condition
  terms_and_condition: [],
  pdf: [],
  is_active: { type: Boolean, default: true },
});
checkListTitleSchema.plugin(timestamps);

mongoose.model("checklist_title_code", checkListTitleSchema);

module.exports = mongoose.model("checklist_title_code");
