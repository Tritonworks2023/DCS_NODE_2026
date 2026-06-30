const model = require("../../model/index");

const getShoppingTypes = async (id) => {
  const data = await model.shoppingTypesModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getShoppingTypes };
