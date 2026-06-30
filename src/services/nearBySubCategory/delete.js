const model = require("../../model/index");

const deleteNearBySubCategory = async (id) => {
  const data = await model.nearBySubCategoryModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteNearBySubCategory };
