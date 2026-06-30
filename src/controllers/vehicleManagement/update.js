const { vehicleManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const updateVehicle = async (req, res, next) => {
  try {
    const data = await vehicleManagementService.updateVehicle(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.VEHICLE_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateVehicle };
