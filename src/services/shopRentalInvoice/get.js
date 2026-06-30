const model = require("../../model/index");

const getShopRentalInv = async (id) => {
  const data = await model.shop_rental_entryModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getShopRentalInv };
