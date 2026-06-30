const model = require("../../model/index");

const deleteSubShoppingTypes = async (id) => {
  const data = await model.subShoppingTypesModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteSubShoppingTypes };
