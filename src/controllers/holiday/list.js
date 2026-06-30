const { holidayService } = require("../../services/index");
const utils = require("../../utils/index");

const listHoliday = async (req, res, next) => {
  try {
    const data = await holidayService.listHoliday(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.DATA_RETRIVED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listHoliday };
