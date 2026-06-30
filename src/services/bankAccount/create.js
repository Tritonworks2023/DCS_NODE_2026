const model = require("../../model/index");

const createBank = async (payload) => {
  const data = await model.bankAccountModel.create({ ...payload });
  return data;
};
module.exports = { createBank };
