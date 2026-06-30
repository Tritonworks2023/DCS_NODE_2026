const model = require("../../model/index");

const updateBanner = async (id, payload) => {
  const data = await model.bannerModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateBanner };
