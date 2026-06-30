const model = require("../../model/index");

const deleteVoucherAllocation = async (id) => {
  const data = await model.voucherAllocationModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteVoucherAllocation };
