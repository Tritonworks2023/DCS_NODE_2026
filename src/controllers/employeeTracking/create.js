const { employeeTrackingService } = require("../../services/index");
const utils = require("../../utils/index");

const createTracking = async (req, res, next) => {
  try {
    const data = await employeeTrackingService.createTracking(req.body);

    return res.json({
      Status: "Success",
      Message: "Employee Tracking created successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createTracking };
