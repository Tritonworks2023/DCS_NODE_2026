const model = require("../../model/index");

const getChecklistSubcategory = async (id) => {
  const data = await model.checkListSubCategoryModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getChecklistSubcategory };
