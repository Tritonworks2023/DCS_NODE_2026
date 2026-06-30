const { vehicleManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const listVehicles = async (req, res, next) => {
  try {
    const data = await vehicleManagementService.listVehicles(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.VEHICLE_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listVehicles };
