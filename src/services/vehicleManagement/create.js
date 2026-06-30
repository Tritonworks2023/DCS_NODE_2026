const model = require("../../model/index");

const createVehicle = async (payload) => {
  const data = await model.vehicleManagementModel.create({ ...payload });
  return data;
};
module.exports = { createVehicle };
