const model = require("../../model/index");

const getVoucher = async (id) => {
  const data = await model.payment_voucherModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getVoucher };
