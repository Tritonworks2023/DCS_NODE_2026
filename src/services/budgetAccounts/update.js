const model = require("../../model/index");

const updateBudgetAccounts = async (id, payload) => {
  const data = await model.budgetAccountsModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateBudgetAccounts };
