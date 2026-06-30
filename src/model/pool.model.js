const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const objectId = mongoose.Types.ObjectId;

const optionSchema = new mongoose.Schema({
  option: {
    type: String,
    required: true,
  },
  count: {
    type: Number,
    default: 0,
  },
  user_ids: [
    {
      type: objectId,
      ref: "users",
    },
  ],
});

const questionSchema = new mongoose.Schema({
  community_id: { type: objectId, ref: "community_management" },
  question: {
    type: String,
    required: true,
  },
  select_type: {
    type: String,
    enum: ["single", "multiple"], // single = only one option per user
    default: "single",
  },
  index: {
    type: [optionSchema],
    default: [],
  },
  created_by: { type: objectId },
  created_at: {
    type: Date,
    default: Date.now,
  },

  is_active: { type: Boolean, default: true },
});

questionSchema.plugin(timestamps);

mongoose.model("pool", questionSchema);

module.exports = mongoose.model("pool");
