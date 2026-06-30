const model = require("../../model/index");

const updateCD = async (id, payload) => {
  const data = await model.debit_credit_entryModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateCD };
