const { meetingService } = require("../../services/index");
const utils = require("../../utils/index");

const getMeeting = async (req, res, next) => {
  try {
    const data = await meetingService.getMeeting(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.MEETING_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getMeeting };
