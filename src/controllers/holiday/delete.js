const { holidayService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteHoliday = async (req, res, next) => {
  try {
    const data = await holidayService.deleteHoliday(req.params.id);

    return res.json({
      Status: "Success",
      Message: "Holiday Deleted",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteHoliday };
