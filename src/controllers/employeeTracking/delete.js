const { employeeTrackingService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteTracking = async (req, res, next) => {
  try {
    const data = await employeeTrackingService.deleteTracking(req.params.id);

    return res.json({
      Status: "Success",
      Message: "Employee Tracking deleted successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteTracking };
