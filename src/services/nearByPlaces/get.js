const model = require("../../model/index");

const getNearByPlace = async (id) => {
  const data = await model.nearByPlaceModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getNearByPlace };
