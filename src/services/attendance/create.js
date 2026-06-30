const model = require("../../model/index");
const moment = require("moment");
const { errorMsg } = require("../../utils/message");
const mongoose = require("mongoose");
const { geoFencing } = require("../../utils/geofencing");

const createAttendance = async (payload) => {
  const currentStartDate = moment().startOf("days"); // commented date filter to get last record for night shift employees
  const currentEndDate = moment().endOf("days");
  // const isOutSidePermises = await geoFencing(
  //   Number(payload.lat),
  //   Number(payload.lng),
  //   payload.community_id
  // );
  // if (!isOutSidePermises) {
  //   throw new Error(errorMsg.ATTENDANCE_OUTSIDE_PERMISES);
  // }

  const getLastRecord = await model.attendanceModel
    .findOne(
      {
        community_id: new mongoose.Types.ObjectId(payload.community_id),
        user_id: new mongoose.Types.ObjectId(payload.user_id),
        // createdAt: {
        //   $gte: new Date(currentStartDate),
        //   $lte: new Date(currentEndDate),
        // },
      },
      {},
      { sort: { createdAt: -1 } }
    )
    .limit(1);
  if (getLastRecord?.status === payload.status) {
    throw new Error(errorMsg.INVALID_CHECKIN_OR_CHECKOUT);
  }
  payload.date = moment.tz(payload.date, "Asia/Kuala_Lumpur").toDate();
  const data = await model.attendanceModel.create({ ...payload });
  return data;
};

module.exports = { createAttendance };
