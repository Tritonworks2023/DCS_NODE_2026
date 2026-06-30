const model = require("../../model/index");

const updateAlertSubCategory = async (id, payload) => {
  const data = await model.alertSubCategoryModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateAlertSubCategory };
