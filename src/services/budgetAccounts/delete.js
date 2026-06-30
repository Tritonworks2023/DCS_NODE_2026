const model = require("../../model/index");

const deleteBudgetAccounts = async (id) => {
  const data = await model.budgetAccountsModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteBudgetAccounts };
