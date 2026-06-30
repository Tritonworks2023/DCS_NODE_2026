const { attendanceService } = require("../../services/index");
const { successMsg } = require("../../utils");

const createAttendance = async (req, res, next) => {
  try {
    const data = await attendanceService.createAttendance(req.body);

    return res.json({
      Status: "Success",
      Message: successMsg.ATTENDANCE_CREATED_SUCCESSFULLY,
      Data: [],
      Code: 200,
    });
  } catch (error) {
    console.log(error);
    console.log(error, "==========error========");
    next(error);
  }
};

module.exports = { createAttendance };
