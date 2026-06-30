const model = require("../../model/index");

const updatePurchase = async (id, payload) => {
  const data = await model.purchaseModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updatePurchase };
