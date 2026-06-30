const model = require("../../model/index");

const createEmergencyContact = async (payload) => {
  const data = await model.emergencyContactModel.create({ ...payload });
  return data;
};
module.exports = { createEmergencyContact };
