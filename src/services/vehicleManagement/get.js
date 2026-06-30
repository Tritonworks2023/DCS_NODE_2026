const model = require("../../model/index");

const getVehicle = async (id) => {
  const data = await model.vehicleManagementModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getVehicle };
