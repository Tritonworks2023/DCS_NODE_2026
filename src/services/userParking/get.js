const model = require("../../model/index");

const getAssignedParking = async (id) => {
  const data = await model.userParkingModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getAssignedParking };
