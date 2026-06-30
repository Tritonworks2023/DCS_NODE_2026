const model = require("../../model/index");

const deleteAttendance = async (payload) => {
  const data = await model.attendanceModel.findByIdAndDelete(payload._id);
  return data;
};

module.exports = { deleteAttendance };
