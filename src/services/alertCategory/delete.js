const model = require("../../model/index");

const deleteAlertCategory = async (id) => {
  const data = await model.alertCategoryModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteAlertCategory };
