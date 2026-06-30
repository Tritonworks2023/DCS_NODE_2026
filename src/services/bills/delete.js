const model = require("../../model/index");

const deleteBill = async (id) => {
  const data = await model.billModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteBill };
