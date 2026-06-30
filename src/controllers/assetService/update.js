const { assetService } = require("../../services/index");
const utils = require("../../utils/index");

const updateAssetService = async (req, res, next) => {
  try {
    const data = await assetService.updateAssetService(req.params.id, req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.ASSET_SERVICE_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateAssetService };
