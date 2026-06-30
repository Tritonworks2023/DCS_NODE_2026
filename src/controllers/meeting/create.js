const { meetingService } = require("../../services/index");
const utils = require("../../utils/index");

const createMeeting = async (req, res, next) => {
  try {
    const data = await meetingService.createMeeting(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.MEETING_SHEDULED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createMeeting };
