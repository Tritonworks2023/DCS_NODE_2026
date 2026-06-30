const model = require("../../model/index");

const deleteAssetService = async (id) => {
  const data = await model.assetServiceModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteAssetService };
