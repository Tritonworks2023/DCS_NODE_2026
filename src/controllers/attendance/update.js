const { attendanceService } = require("../../services/index");
const { successMsg } = require("../../utils");

const updateAttendance = async (req, res, next) => {
  try {
    const data = await attendanceService.updateAttendance(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: successMsg.ATTENDANCE_UPDATED_SUCCESSFULLY,
      Data: [],
      Code: 200,
    });
  } catch (error) {
    console.log(error);
    console.log(error, "==========error========");
    next(error);
  }
};

module.exports = { updateAttendance };
