const model = require("../../model/index");

const deleteNearByPlace = async (id) => {
  const data = await model.nearByPlaceModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteNearByPlace };
