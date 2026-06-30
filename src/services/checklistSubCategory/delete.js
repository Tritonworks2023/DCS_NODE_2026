const model = require("../../model/index");

const deleteChecklistSubcategory = async (id) => {
  const data = await model.checkListSubCategoryModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteChecklistSubcategory };
