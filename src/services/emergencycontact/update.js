const model = require("../../model/index");

const updateEmergencyContact = async (id, payload) => {
  const data = await model.emergencyContactModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateEmergencyContact };
