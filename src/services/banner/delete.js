const model = require("../../model/index");

const deleteBanner = async (id) => {
  const data = await model.bannerModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteBanner };
