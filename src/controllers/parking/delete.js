const { parkingService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteParking = async (req, res, next) => {
  try {
    const data = await parkingService.deleteParking(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.PARKING_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteParking };
