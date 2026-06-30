const model = require("../../model/index");

const createPurchase = async (payload) => {
  const data = await model.purchaseModel.create({ ...payload });
  return data;
};
module.exports = { createPurchase };
