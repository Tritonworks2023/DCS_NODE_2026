const model = require("../../model/index");

const updateBankAccount = async (id, payload) => {
  const data = await model.bankAccountModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateBankAccount };
