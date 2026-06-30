const model = require("../../model/index");

const updateSubShoppingType = async (id, payload) => {
  const data = await model.subShoppingTypesModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateSubShoppingType };
