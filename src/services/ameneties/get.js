const model = require("../../model/index");

const getAmenity = async (id) => {
  const data = await model.amenitiesModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getAmenity };
