const { advertisementService } = require("../../services/index");
const utils = require("../../utils/index");

const updateAd = async (req, res, next) => {
  try {
    const data = await advertisementService.updateAd(req.params.id, req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.AD_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateAd };
