const model = require("../../model/index");

const getAssetCategory = async (id) => {
  const data = await model.assetCategoryModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getAssetCategory };
