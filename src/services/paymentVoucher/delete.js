const model = require("../../model/index");

const deleteVoucher = async (id) => {
  const data = await model.payment_voucherModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteVoucher };
