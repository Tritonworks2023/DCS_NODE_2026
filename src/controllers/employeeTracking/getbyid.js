const { employeeTrackingService } = require("../../services/index");
const utils = require("../../utils/index");

const getTracking = async (req, res, next) => {
  try {
    const data = await employeeTrackingService.getTracking(req.params.id);

    return res.json({
      Status: "Success",
      Message: "Employee Tracking fetched successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getTracking };
