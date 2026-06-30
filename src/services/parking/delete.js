const { default: mongoose } = require("mongoose");
const model = require("../../model/index");

const deleteParking = async (id) => {
  const data = await model.parkingModel.findOneAndUpdate(
    { "parking._id": new mongoose.Types.ObjectId(id) },
    {
      $set: {
        "parking.$.is_active": false,
      },
    },
    { new: true }
  );
  return data;
};
module.exports = { deleteParking };
