const model = require("../../model/index");

const createBanner = async (payload) => {
  const data = await model.bannerModel.create({ ...payload });
  return data;
};
module.exports = { createBanner };
