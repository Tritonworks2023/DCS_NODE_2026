const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const objectId = mongoose.Schema.ObjectId;
const checkListSchema = new mongoose.Schema({
  community_id: { type: objectId, ref: "community_management" },
  order: { type: Number },
  checklist_category: { type: objectId },
  checklist_sub_category: { type: objectId },
  checklist_title_id: { type: objectId },
  checklist_title: { type: String },
  checklist_code: { type: String, index: true },
  field_name: { type: String },
  field_type: {
    type: String,
    enum: [
      "Text",
      "Number",
      "Dropdown",
      "Checkbox",
      "Radio",
      "Date",
      "Time",
      "File",
      "Textarea",
      "Signature",
      "Vendor",
      "Mechanic",
      "Material",
      "ViewOnly",
    ],
  },
  field_length: { type: String },
  field_comments: { type: String },
  field_value: { type: String },
  drop_down: { type: Array },
  field_update_reason: { type: String },
  created_by: { type: objectId, default: null },
  updated_by: { type: objectId, default: null },
  is_active: { type: Boolean, default: true },
  field_required: { type: Boolean },
  check_list_type: {
    type: [String],
    enum: ["M", "Q", "H", "A"],
    // required: true,  annual, monthly, daily
  },
  is_editable: { type: Boolean, default: true },
  is_residential_use: { type: Boolean, default: false },
  is_commercial_use: { type: Boolean, default: false },
  is_office_use: { type: Boolean, default: false },
});
checkListSchema.plugin(timestamps);

checkListSchema.index({ community_id: 1, checklist_code: 1 });

mongoose.model("checklist", checkListSchema);

module.exports = mongoose.model("checklist");
