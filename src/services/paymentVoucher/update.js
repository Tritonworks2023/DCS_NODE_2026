const model = require("../../model/index");

const updatevoucher = async (id, payload) => {
  const data = await model.payment_voucherModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updatevoucher };
