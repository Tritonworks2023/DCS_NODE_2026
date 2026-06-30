const { default: mongoose } = require("mongoose");
const model = require("../../model/index");
const ObjectId = mongoose.Types.ObjectId;
const moment = require("moment-timezone");

const listTimeExceededVisitors = async (query) => {
  const { communityId } = query;

  const currentDate = moment
    .tz("Asia/Kuala_Lumpur")
    .startOf("day")
    .utc()
    .toDate();
  const endDate = moment.tz("Asia/Kuala_Lumpur").endOf("day").utc().toDate();

  let matchStage = {
    is_active: true,
    visitor_entry_date_time: { $gte: currentDate },
  };

  if (communityId) {
    matchStage.community_id = new ObjectId(communityId);
  }

  const now = moment().tz("Asia/Kuala_Lumpur").toDate();

  // Define today's 5 PM in Malaysia
  const today5PM = moment
    .tz("Asia/Kuala_Lumpur")
    .set({
      hour: 17,
      minute: 0,
      second: 0,
      millisecond: 0,
    })
    .toDate();
  console.log("today5PM", today5PM);
  console.log("now", now);
  console.log("matchStage", matchStage);
  const recordList = await model.visitorManagementModel.aggregate([
    { $match: matchStage },
    {
      $match: {
        is_entered: true,
        is_exited: false,
        visitor_role: {
          $in: ["drop-off", "food", "delivery", "contractors", "transport"],
        },
      },
    },
    // Calculate time difference in minutes
    {
      $addFields: {
        minutesElapsed: {
          $divide: [
            {
              $subtract: [
                { $dateAdd: { startDate: "$$NOW", unit: "hour", amount: 8 } },
                "$visitor_entry_date_time",
              ],
            },
            1000 * 60,
          ],
        },
      },
    },
    // Filter by role-specific rules
    {
      $match: {
        $or: [
          // food/delivery/drop-off: more than 20 minutes
          {
            visitor_role: {
              $in: ["drop-off", "food", "delivery", "transport"],
            },
            minutesElapsed: { $gt: 20 },
          },
          // contractors: current time past 5pm Malaysia
          {
            visitor_role: "contractors",
            $expr: {
              $gt: [now, today5PM],
            },
          },
        ],
      },
    },
    {
      $project: {
        visitor_name: 1,
        visitor_entry_date_time: 1,
        visitor_role: 1,
        community_id: 1,
        minutesElapsed: 1,
      },
    },
  ]);
  console.log("recordList", recordList);

  return recordList;
};

module.exports = { listTimeExceededVisitors };
