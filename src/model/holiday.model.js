const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;

const holidaySchema = new mongoose.Schema({
  community_id: { type: ObjectId },
  HLDYYR: { type: Number, required: true, index: true },
  HLDYDT: { type: Date, required: true, index: true },
  HLCODE: { type: String, enum: ["PH", "SH", "NH", "CH"] }, // PH: Public, SH: State, NH: National, CH: Company
  HLDYNAME: { type: String, required: true },
  is_active: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

// Create a model using the schema
mongoose.model("Holiday", holidaySchema);

module.exports = mongoose.model("Holiday");
