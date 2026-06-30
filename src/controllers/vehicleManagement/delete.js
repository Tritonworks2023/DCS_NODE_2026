const { vehicleManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const removeVehicle = async (req, res, next) => {
  try {
    const data = await vehicleManagementService.deleteVehicle(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.VEHICLE_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { removeVehicle };
