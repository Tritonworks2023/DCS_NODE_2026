const { meetingService } = require("../../services/index");
const utils = require("../../utils/index");

const listMeetings = async (req, res, next) => {
  try {
    const data = await meetingService.listMeetings(req.query, req.loggedUser);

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
module.exports = { listMeetings };
