const { shiftmeetingDcsService } = require("../../services/index");
const utils = require("../../utils/index");
const async = require("async");

const shiftmeeting = async (req, res, next) => {
  try {
    const data = await shiftmeetingDcsService.createShiftMeeting(req.body);

    return res.json({
      Status: "Success",
      Message: `Shift Meeting Created Successfully`,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};

module.exports = { shiftmeeting };
