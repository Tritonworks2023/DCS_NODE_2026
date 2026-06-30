const model = require("../../model/index");

const getAlertcategory = async (id) => {
  const data = await model.alertCategoryModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getAlertcategory };
