const model = require("../../model/index");
const mongoose = require("mongoose");

const deleteCD = async (id) => {
  const data = await model.debit_credit_entryModel.findOneAndUpdate(
    { _id: new mongoose.Types.ObjectId(id) },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteCD };
