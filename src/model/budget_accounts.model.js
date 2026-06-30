const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");

const budgetAccoutsSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_managementy" },
  budget_id: { type: ObjectId, ref: "budgets" },
  expance_account: { type: String },
  budget_amount: { type: Number, default: 0 },
  actual_budget: { type: Number, default: 0 },
  variance: { type: Number, default: 0 },
  is_active: { type: Boolean, default: true },
});
budgetAccoutsSchema.plugin(timestamps);

mongoose.model("budget_expence_account", budgetAccoutsSchema);

module.exports = mongoose.model("budget_expence_account");
