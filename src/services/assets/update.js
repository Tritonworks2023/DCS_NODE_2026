const model = require("../../model/index");

const updateAsset = async (id, payload) => {
  const data = await model.assetManagementModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateAsset };
