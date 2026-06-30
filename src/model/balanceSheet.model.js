const mongoose = require("mongoose");
const timestamps = require("mongoose-timestamp");
const ObjectId = mongoose.Types.ObjectId;

const balanceSheetSchema = new mongoose.Schema({
  community_id: { type: ObjectId },
  current_asset_name: { type: String, required: true },
  amount: { type: Number, required: true, default: 0 },
  is_active: { type: Boolean, default: true },
});
balanceSheetSchema.plugin(timestamps);

mongoose.model("balanceSheet", balanceSheetSchema);

module.exports = mongoose.model("balanceSheet");
