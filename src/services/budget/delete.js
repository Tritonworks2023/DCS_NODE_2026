const model = require("../../model/index");

const deleteBudget = async (id) => {
  const data = await model.budgetModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteBudget };
