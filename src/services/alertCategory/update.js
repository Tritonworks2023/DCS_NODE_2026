const model = require("../../model/index");

const updateAlertCategory = async (id, payload) => {
  const data = await model.alertCategoryModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateAlertCategory };
