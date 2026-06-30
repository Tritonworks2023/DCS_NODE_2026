const model = require("../../model/index");
const moment = require("moment-timezone");

const getAttendance = async (payload) => {
  // const currentDate = moment.tz("Asia/Kuala_Lumpur").startOf("day").toDate();
  // updated due to shift validation issue
  const data = await model.attendanceModel
    .find({
      user_id: payload,
      // createdAt: { $gte: new Date(currentDate) },
    })
    .sort({ createdAt: -1 }).limit(1);
  return data;
};

module.exports = { getAttendance };
