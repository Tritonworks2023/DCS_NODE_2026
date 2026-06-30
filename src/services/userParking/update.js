const model = require("../../model/index");
const mongoose = require("mongoose");

const updateAssignedParking = async (id, payload) => {
  const data = await model.userParkingModel.findOneAndUpdate(
    { _id: new mongoose.Types.ObjectId(id) },
    {
      ...payload,
    }
  );
  return data;
};
module.exports = { updateAssignedParking };
