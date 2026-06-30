const { holidayService } = require("../../services/index");
const utils = require("../../utils/index");

const createHoliday = async (req, res, next) => {
  try {
    const data = await holidayService.createHoliday(req.body);

    return res.json({
      Status: "Success",
      Message: "Holiday Created Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createHoliday };
