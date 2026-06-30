const { communityLocationService } = require("../../services/index");
const utils = require("../../utils/index");

const listLocations = async (req, res, next) => {
  try {
    const data = await communityLocationService.listLocations(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.LOCATION_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listLocations };
