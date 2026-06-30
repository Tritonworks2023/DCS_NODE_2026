const { vehicleManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const createVehicle = async (req, res, next) => {
  try {
    const data = await vehicleManagementService.createVehicle(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.VEHICLE_ADDED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createVehicle };
