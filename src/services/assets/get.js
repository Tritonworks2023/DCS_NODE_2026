const model = require("../../model/index");

const getAsset = async (id) => {
  const data = await model.assetManagementModel
    .findOne({
      $or: [
        { _id: id },
        { asset_tag: id }, // replace `anotherKey` and `someValue`
      ],
      is_active: true,
    })
    .populate("asset_category")
    .populate("location");
  return data;
};
module.exports = { getAsset };
