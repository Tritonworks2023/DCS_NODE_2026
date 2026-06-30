const { WaterMeterReadingService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteReading = async (req, res, next) => {
  try {
    const data = await WaterMeterReadingService.deleteData(req.params.id);

    return res.json({
      Status: "Success",
      Message: "Water Meter Reading Deleted successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteReading };
