const model = require("../../model/index");

const getBudget = async (id) => {
  const data = await model.budgetModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getBudget };
