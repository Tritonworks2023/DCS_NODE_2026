const model = require("../../model/index");

const deleteSubAlertCategory = async (id) => {
  const data = await model.alertSubCategoryModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteSubAlertCategory };
