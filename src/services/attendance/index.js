const { createAttendance } = require("./create");
const { deleteAttendance } = require("./delete");
const { getAttendance } = require("./get");
const { attendanceList } = require("./list");
const { updateAttendance } = require("./update");
const { attendanceListAdmin } = require("./listadmin");
const { getAttendanceRecords } = require("./attendance_sync");
const { createMasterAttd } = require("./masterAttd");
const { attendanceMasterList } = require("./list_mater_attend");
const {groupAttendanceByuser}=require("./group_by_user_list")

module.exports = {
  groupAttendanceByuser,
  createAttendance,
  deleteAttendance,
  updateAttendance,
  getAttendance,
  attendanceList,
  attendanceListAdmin,
  getAttendanceRecords,
  createMasterAttd,
  attendanceMasterList,
};
