const model = require("../../model/index");

const deleteLocation = async (id) => {
  const data = await model.communityLocationsModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteLocation };
