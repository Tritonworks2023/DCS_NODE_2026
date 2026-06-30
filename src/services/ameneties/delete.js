const model = require("../../model/index");

const deleteAmenity = async (id) => {
  const data = await model.amenitiesModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteAmenity };
