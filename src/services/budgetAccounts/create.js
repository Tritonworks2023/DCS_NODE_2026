const model = require("../../model/index");

const createBudgetAccounts = async (payload) => {
  const data = await model.budgetAccountsModel.create({ ...payload });
  return data;
};
module.exports = { createBudgetAccounts };
