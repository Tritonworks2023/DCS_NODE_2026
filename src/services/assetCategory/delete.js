const model = require("../../model/index");

const deleteAssetCategory = async (id) => {
  const data = await model.assetCategoryModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteAssetCategory };
