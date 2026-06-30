const { assetService } = require("../../services/index");
const utils = require("../../utils/index");

const getAssetService = async (req, res, next) => {
  try {
    const data = await assetService.getAssetService(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.ASSET_SERVICE_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getAssetService };
