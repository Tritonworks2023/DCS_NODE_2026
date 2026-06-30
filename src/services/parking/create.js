const model = require("../../model/index");

const createParking = async (payload) => {
  // let data;
  // const existCommunity = await model.parkingModel.findOne({
  //   community_id: payload.community_id,
  // });
  // if (existCommunity) {
  //   data = await model.parkingModel.findOneAndUpdate(
  //     { community_id: existCommunity.community_id },
  //     { $push: { parking: payload.parking } }
  //   );
  // } else {
    data = await model.parkingModel.create({ ...payload });
 // }

  return data;
};
module.exports = { createParking };
