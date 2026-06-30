const { WaterMeterReadingService } = require("../../services/index");
const utils = require("../../utils/index");

const upadateReading = async (req, res, next) => {
  try {
    const data = await WaterMeterReadingService.updateReading(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: "Water Meter Reading Updated successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { upadateReading };
