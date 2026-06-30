const { advertisementService } = require("../../services/index");
const utils = require("../../utils/index");

const getAd = async (req, res, next) => {
  try {
    const data = await advertisementService.getAd(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.AD_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getAd };
