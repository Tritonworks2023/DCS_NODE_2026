const { holidayService } = require("../../services/index");
const utils = require("../../utils/index");

const updateHoliday = async (req, res, next) => {
  try {
    const data = await holidayService.updateHoliday(req.params.id, req.body);

    return res.json({
      Status: "Success",
      Message: "Holiday Updated Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateHoliday };
