const model = require("../../model/index");

const updatevoucherAllocation = async (id, payload) => {
  const data = await model.voucherAllocationModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updatevoucherAllocation };
