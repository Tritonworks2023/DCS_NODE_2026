const model = require("../../model/index");

const assignParking = async (payload) => {
  let data;
  const existCommunity = await model.parkingModel.findOne({
    community_id: payload.community_id,
  });
  const existUser = await model.parkingModel.findOne({
    community_id: payload.community_id,
  });
  if (!existCommunity) {
    throw new Error("Community does not exist");
  } else if (!existUser) {
    throw new Error("User does not exist");
  }

  const assignParkingData = await model.userParkingModel.create({
    community_id: payload.community_id,
    user_id: payload.user_id,
    parking_id: payload.parking_id,
  });

  return assignParkingData;
};
module.exports = { assignParking };
