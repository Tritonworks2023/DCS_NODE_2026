const model = require("../../model/index");
const mongoose = require("mongoose");

const deleteShopRentalInvoice = async (id) => {
  const data = await model.shop_rental_entryModel.findOneAndUpdate(
    { _id: new mongoose.Types.ObjectId(id) },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteShopRentalInvoice };
