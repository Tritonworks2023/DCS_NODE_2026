const { nearByPlaceService } = require("../../services/index");
const utils = require("../../utils/index");

const listNearByPlace = async (req, res, next) => {
  try {
    const data = await nearByPlaceService.listNearByPlace(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.NEAR_BY_PLACE_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listNearByPlace };
