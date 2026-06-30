const { communityLocationService } = require("../../services/index");
const utils = require("../../utils/index");

const createLocation = async (req, res, next) => {
  try {
    const data = await communityLocationService.createLocation(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.LOCATION_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createLocation };
