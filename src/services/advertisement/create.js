const model = require("../../model/index");

const createAd = async (payload) => {
  const data = await model.advertisementModel.create({ ...payload });
  return data;
};
module.exports = { createAd };
