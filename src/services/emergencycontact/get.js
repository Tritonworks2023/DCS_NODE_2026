const model = require("../../model/index");

const getEmergencyContact = async (id) => {
  const data = await model.emergencyContactModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getEmergencyContact };
