const model = require("../../model/index");

const getPurchase = async (id) => {
  const data = await model.purchaseModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getPurchase };
