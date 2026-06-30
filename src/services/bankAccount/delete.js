const model = require("../../model/index");

const deleteBank = async (id) => {
  const data = await model.bankAccountModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteBank };
