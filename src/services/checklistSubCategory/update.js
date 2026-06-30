const model = require("../../model/index");

const updateChecklistSubcategory = async (id, payload) => {
  const data = await model.checkListSubCategoryModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateChecklistSubcategory };
