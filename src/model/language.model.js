const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");

const languageSchema = new mongoose.Schema({
  language: { type: String },
  is_active: { type: Boolean, default: true },
});
languageSchema.plugin(timestamps);

mongoose.model("language", languageSchema);

module.exports = mongoose.model("language");
