const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const timestamps = require("mongoose-timestamp");
const { budgetPeriodType } = require("../utils");
const budgetSchema = new mongoose.Schema({
  community_id: { type: ObjectId, ref: "community_managementy" },
  budget_name: { type: String },
  budget_category: { type: String },
  budget_period_type: {
    type: String,
    enum: [
      budgetPeriodType.annual,
      budgetPeriodType.halfYearly,
      budgetPeriodType.quarterly,
      budgetPeriodType.monthly,
    ],
  },
  budget_start_date: { type: Date },
  budget_end_date: { type: Date },
  is_active: { type: Boolean, default: true },
});
budgetSchema.plugin(timestamps);

mongoose.model("budgets", budgetSchema);

module.exports = mongoose.model("budgets");
