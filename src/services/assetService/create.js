const model = require("../../model/index");

const createAssetService = async (payload) => {
  const data = await model.assetServiceModel.create({ ...payload });
  return data;
};
module.exports = { createAssetService };
