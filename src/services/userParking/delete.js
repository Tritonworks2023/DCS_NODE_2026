const { default: mongoose } = require("mongoose");
const model = require("../../model/index");

const unassignParking = async (id) => {
  const data = await model.userParkingModel.findOneAndUpdate(
    { _id: new mongoose.Types.ObjectId(id) },
    { is_active: false },
    { new: true }
  );
  return data;
};
module.exports = { unassignParking };
