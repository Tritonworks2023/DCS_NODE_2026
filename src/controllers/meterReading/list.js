const { WaterMeterReadingService } = require("../../services/index");
const utils = require("../../utils/index");

const listWaterReading = async (req, res, next) => {
  try {
    const data = await WaterMeterReadingService.listWaterReading(req.query);

    return res.json({
      Status: "Success",
      Message: "Water Meter Reading List fetched successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listWaterReading };
