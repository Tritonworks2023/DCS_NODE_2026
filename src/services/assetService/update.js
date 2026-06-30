const model = require("../../model/index");

const updateAssetService = async (id, payload) => {
  const data = await model.assetServiceModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateAssetService };
