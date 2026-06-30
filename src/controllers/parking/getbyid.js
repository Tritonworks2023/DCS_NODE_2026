const { parkingService } = require("../../services/index");
const utils = require("../../utils/index");

const getParking = async (req, res, next) => {
  try {
    const data = await parkingService.getParking(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.PARKING_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getParking };
