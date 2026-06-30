const model = require("../../model/index");

const getCD = async (id) => {
  const data = await model.debit_credit_entryModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getCD };
