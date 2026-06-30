const model = require("../../model/index");

const createPaymentVoucherAllocation = async (payload) => {
  const data = await model.voucherAllocationModel.create({ ...payload });

  return data;
};

module.exports = { createPaymentVoucherAllocation };
