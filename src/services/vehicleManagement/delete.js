const model = require("../../model/index");

const deleteVehicle = async (id) => {
  const data = await model.vehicleManagementModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteVehicle };
