const model = require("../../model/index");

const deleteBillCategory = async (id) => {
  const data = await model.billCategoriesModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteBillCategory };
