const model = require("../../model/index");

const updateVehicle = async (id, payload) => {
  const data = await model.vehicleManagementModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateVehicle };
