const { attendanceService } = require("../../services/index");
const { successMsg } = require("../../utils");

const deleteAttendance = async (req, res, next) => {
  try {
    const data = await attendanceService.deleteAttendance(req.params.id);

    return res.json({
      Status: "Success",
      Message: successMsg.ATTENDANCE_DELETED_SUCCESSFULLY,
      Data: [],
      Code: 200,
    });
  } catch (error) {
    console.log(error);
    console.log(error, "==========error========");
    next(error);
  }
};

module.exports = { deleteAttendance };
