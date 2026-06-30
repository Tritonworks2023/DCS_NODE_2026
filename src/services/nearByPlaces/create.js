const model = require("../../model/index");

const createNearByPlace = async (payload) => {
  const data = await model.nearByPlaceModel.create({ ...payload });
  return data;
};
module.exports = { createNearByPlace };
