const model = require("../../model/index");

const getVisitorcategory = async (id) => {
  const data = await model.visitorCategoryModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getVisitorcategory };
