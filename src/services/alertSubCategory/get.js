const model = require("../../model/index");

const getAlertSubcategory = async (id) => {
  const data = await model.alertSubCategoryModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};


const getAlertSubcategoryByCat = async (id) => {
  const data = await model.alertSubCategoryModel.find({
    category_id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getAlertSubcategory,getAlertSubcategoryByCat };
