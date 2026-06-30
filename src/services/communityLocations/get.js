const model = require("../../model/index");

const getLocation = async (id) => {
  const data = await model.communityLocationsModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getLocation };
