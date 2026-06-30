const model = require("../../model/index");

const createAssetCategory = async (payload) => {
  const data = await model.assetCategoryModel.create({ ...payload });
  return data;
};
module.exports = { createAssetCategory };
