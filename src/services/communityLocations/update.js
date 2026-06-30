const model = require("../../model/index");

const updateLocation = async (id, payload) => {
  const data = await model.communityLocationsModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateLocation };
