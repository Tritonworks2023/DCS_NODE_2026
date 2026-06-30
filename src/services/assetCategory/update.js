const model = require("../../model/index");

const updateAssetCategory = async (id, payload) => {
  const data = await model.assetCategoryModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateAssetCategory };
