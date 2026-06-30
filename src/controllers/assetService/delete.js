const { assetService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteAssetService = async (req, res, next) => {
  try {
    const data = await assetService.deleteAssetService(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.ASSET_SERVICE_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteAssetService };
