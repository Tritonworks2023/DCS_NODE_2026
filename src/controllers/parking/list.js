const { parkingService } = require("../../services/index");
const utils = require("../../utils/index");

const listParking = async (req, res, next) => {
  try {
    const data = await parkingService.listParking(req.query);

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
module.exports = { listParking };
