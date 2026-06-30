const model = require("../../model/index");

const updateBudget = async (id, payload) => {
  const data = await model.budgetModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateBudget };
