const model = require("../../model/index");

const updateChecklistCategory = async (id, payload) => {
  const data = await model.checklistCategoryModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateChecklistCategory };
