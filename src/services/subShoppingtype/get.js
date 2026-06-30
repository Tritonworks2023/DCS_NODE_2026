const model = require("../../model/index");

const getSubShoppingTypes = async (id) => {
  const data = await model.subShoppingTypesModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getSubShoppingTypes };
