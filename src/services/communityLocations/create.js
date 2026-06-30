const { errorMsg } = require("../../utils");
const model = require("../../model/index");

const createLocation = async (payload) => {
  const locationCodeExist = await model.communityLocationsModel.findOne({
    community_id: payload.community_id,
    location_code: payload.location_code,
  });
  if (locationCodeExist) {
    throw new Error(errorMsg.LOCATION_ALREADY_EXISTS);
  }
  const data = await model.communityLocationsModel.create({ ...payload });
  return data;
};
module.exports = { createLocation };
