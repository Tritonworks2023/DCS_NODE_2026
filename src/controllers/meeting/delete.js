const { meetingService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteMeeting = async (req, res, next) => {
  try {
    const data = await meetingService.deleteMeeting(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.MEETING_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteMeeting };
