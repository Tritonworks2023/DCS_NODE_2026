const model = require("../../model/index");

const approvePurchase = async (id, payload) => {
  const data = await model.purchaseModel.findOneAndUpdate(
    { _id: id },
    { $set: { status: payload.approveStatus } }
  );
  return data;
};
module.exports = { approvePurchase };
