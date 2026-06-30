const model = require("../../model/index");
const moment = require("moment-timezone");

const createMasterAttd = async (payload) => {
  // const currentDate = moment.tz("Asia/Kuala_Lumpur").startOf("day").toDate();
  // updated due to shift validation issue
  const data = await model.masterAttendanceModel.insertMany(payload);
  return data;
};

module.exports = { createMasterAttd };
