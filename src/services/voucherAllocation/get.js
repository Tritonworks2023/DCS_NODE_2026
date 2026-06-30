const model = require("../../model/index");

const getVoucherAllocation = async (id) => {
  const data = await model.voucherAllocationModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getVoucherAllocation };
