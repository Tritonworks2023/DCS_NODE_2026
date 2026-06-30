const model = require("../../model/index");

const getBudgetAccount = async (id) => {
  const data = await model.budgetAccountsModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getBudgetAccount };
