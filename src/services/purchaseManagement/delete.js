const model = require("../../model/index");

const deletePurchase = async (id) => {
  const data = await model.purchaseModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deletePurchase };
