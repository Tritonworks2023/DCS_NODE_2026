const model = require("../../model/index");

const updateShopRentalInv = async (id, payload) => {
  const data = await model.shop_rental_entryModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateShopRentalInv };
