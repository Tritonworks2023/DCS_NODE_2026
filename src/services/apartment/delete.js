const model = require("../../model/index");

const deleteApartment = async (id) => {
  const data = await model.apartmentModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteApartment };
