const { communityLocationService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteLocation = async (req, res, next) => {
  try {
    const data = await communityLocationService.deleteLocation(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.LOCATION_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteLocation };
