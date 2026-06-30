const model = require("../../model/index");

const updateNearBySubCategory = async (id, payload) => {
  const data = await model.nearBySubCategoryModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateNearBySubCategory };
