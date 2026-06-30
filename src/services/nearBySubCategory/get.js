const model = require("../../model/index");

const getNearBySubcategory = async (id) => {
  const data = await model.nearBySubCategoryModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getNearBySubcategory };
