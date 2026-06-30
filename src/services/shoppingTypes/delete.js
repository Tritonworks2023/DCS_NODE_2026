const model = require("../../model/index");

const deleteShoppingTypes = async (id) => {
  const data = await model.shoppingTypesModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteShoppingTypes };
