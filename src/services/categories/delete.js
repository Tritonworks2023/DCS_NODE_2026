const model = require("../../model/index");

const deleteCategory = async (id) => {
  const data = await model.categoryModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteCategory };
