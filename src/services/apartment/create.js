const model = require("../../model/index");

const createApartment = async (payload) => {
  const data = await model.apartmentModel.create({ ...payload });
  return data;
};
module.exports = { createApartment };
