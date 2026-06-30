const { employeeTrackingService } = require("../../services/index");
const utils = require("../../utils/index");

const updateTracking = async (req, res, next) => {
  try {
    const data = await employeeTrackingService.updateTracking(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: "Employee Tracking updated successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateTracking };
