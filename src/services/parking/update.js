const model = require("../../model/index");

const updateParking = async (id, payload) => {
  console.log('payload', payload)
  console.log("payload>>>>>>>", payload.parking[0].parking_slot);
  const data = await model.parkingModel.findOneAndUpdate(
    { "parking._id": id },
    {
      $set: {
        "parking.$.is_occupied": payload.parking[0].is_occupied,
        "parking.$.parking_slot": payload.parking[0].parking_slot,
      },
    }
  );
  return data;
};
module.exports = { updateParking };
