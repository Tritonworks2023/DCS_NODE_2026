const { attendanceService } = require("../../services/index");
const { successMsg } = require("../../utils");

const getAttendanceRecords = async (req, res, next) => {
  try {
    const data = await attendanceService.getAttendanceRecords(req.query);

    const createMaster = await attendanceService.createMasterAttd(data);

    return res.json({
      Status: "Success",
      Message: successMsg.ATTENDANCE_RETRIVED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error);
    console.log(error, "==========error========");
    next(error);
  }
};

module.exports = { getAttendanceRecords };
