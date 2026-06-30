const { nearByPlaceService } = require("../../services/index");
const utils = require("../../utils/index");

const createNearByPlace = async (req, res, next) => {
  try {
    const data = await nearByPlaceService.createNearByPlace(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.NEAR_BY_PLACE_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createNearByPlace };
