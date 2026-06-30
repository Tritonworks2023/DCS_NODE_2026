const model = require("../../model/index");

const deleteAsset = async (id) => {
  const data = await model.assetManagementModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteAsset };
