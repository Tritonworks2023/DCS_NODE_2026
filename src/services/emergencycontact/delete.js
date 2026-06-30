const model = require("../../model/index");
const mongoose = require("mongoose");

const deleteEmergencyContact = async (id) => {
  const data = await model.emergencyContactModel.findOneAndUpdate(
    { _id: new mongoose.Types.ObjectId(id) },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteEmergencyContact };
