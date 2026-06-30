const { employeeTrackingService } = require("../../services/index");
const utils = require("../../utils/index");

const listTracking = async (req, res, next) => {
  try {
    const data = await employeeTrackingService.listTracking(req.query);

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
module.exports = { listTracking };
