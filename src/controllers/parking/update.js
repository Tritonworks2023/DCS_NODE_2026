const { parkingService } = require("../../services/index");
const utils = require("../../utils/index");

const updateParking = async (req, res, next) => {
  try {
    const data = await parkingService.updateParking(req.params.id, req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.PARKING_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateParking };
