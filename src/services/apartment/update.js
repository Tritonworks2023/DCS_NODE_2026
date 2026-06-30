const model = require("../../model/index");

const updateApartment = async (id, payload) => {
  const data = await model.apartmentModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateApartment };
