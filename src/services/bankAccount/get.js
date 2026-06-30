const model = require("../../model/index");

const getBankAccount = async (id) => {
  const data = await model.bankAccountModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getBankAccount };
