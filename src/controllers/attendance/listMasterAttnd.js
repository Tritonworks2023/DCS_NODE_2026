const { attendanceService } = require("../../services/index");
const { successMsg } = require("../../utils");

const attendanceMasterList = async (req, res, next) => {
  try {
    const data = await attendanceService.attendanceMasterList(req.query);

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

module.exports = { attendanceMasterList };
