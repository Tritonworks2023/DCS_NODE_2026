const { advertisementService } = require("../../services/index");
const utils = require("../../utils/index");

const listAds = async (req, res, next) => {
  try {
    const data = await advertisementService.listAds(req.query, req.loggedUser);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.AD_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log("Error in listAds controller", error);
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listAds };
