const model = require("../../model/index");
const mongoose = require("mongoose");

const updateAttendance = async (id, payload) => {
  const data = await model.attendanceModel.findOneAndUpdate(
    { _id: new mongoose.Types.ObjectId(id) },
    { ...payload }
  );
  return data;
};

module.exports = { updateAttendance };
