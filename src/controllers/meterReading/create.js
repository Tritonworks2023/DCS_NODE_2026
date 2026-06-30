const { WaterMeterReadingService } = require("../../services/index");
const utils = require("../../utils/index");

const createReading = async (req, res, next) => {
  try {
    const data = await WaterMeterReadingService.createReading(req.body);

    return res.json({
      Status: "Success",
      Message: "Water Meter Reading Inserted successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createReading };
