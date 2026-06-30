const model = require("../../model/index");

const getAssetService = async (id) => {
  const data = await model.assetServiceModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getAssetService };
