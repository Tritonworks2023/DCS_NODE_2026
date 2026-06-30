const model = require("../../model/index");

const updateAmenity = async (id, payload) => {
  const data = await model.amenitiesModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateAmenity };
