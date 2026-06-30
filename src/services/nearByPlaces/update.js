const model = require("../../model/index");

const updateNearByPlace = async (id, payload) => {
  const data = await model.nearByPlaceModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateNearByPlace };
