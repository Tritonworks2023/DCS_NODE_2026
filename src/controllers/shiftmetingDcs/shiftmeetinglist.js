const { shiftmeetingDcsService } = require("../../services/index");
const utils = require("../../utils/index");

const listShiftmeeting = async (req, res, next) => {
 try {
    const data = await shiftmeetingDcsService.listUser(req.body);

    return res.json({
      Status: "Success",
      Message: `Shift Meeting Listed Successfully`,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listShiftmeeting };
