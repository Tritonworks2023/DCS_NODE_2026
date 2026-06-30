const model = require("../../model/index");

const getBanner = async (id) => {
  const data = await model.bannerModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getBanner };
