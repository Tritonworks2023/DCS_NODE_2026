const model = require("../../model/index");

const createBudget = async (payload) => {
  const data = await model.budgetModel.create({ ...payload });
  return data;
};
module.exports = { createBudget };
