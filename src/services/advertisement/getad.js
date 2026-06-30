const model = require("../../model/index");

const getAd = async (id) => {
  const data = await model.advertisementModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getAd };
