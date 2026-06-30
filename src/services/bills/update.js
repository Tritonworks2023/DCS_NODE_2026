const model = require("../../model/index");

const updateBill = async (id, payload) => {
  const data = await model.billModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateBill };
