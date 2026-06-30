const model = require("../../model/index");

const deleteChecklistCategory = async (id) => {
  const data = await model.checklistCategoryModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteChecklistCategory };
