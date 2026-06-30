const model = require("../../model/index");

const getChecklistCategory = async (id) => {
  const data = await model.checklistCategoryModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getChecklistCategory };
