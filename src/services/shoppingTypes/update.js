const model = require("../../model/index");

const updateShoppingType = async (id, payload) => {
  const data = await model.shoppingTypesModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateShoppingType };
