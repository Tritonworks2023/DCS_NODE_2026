const { assetService } = require("../../services/index");
const utils = require("../../utils/index");

const listAssetService = async (req, res, next) => {
  try {
    const data = await assetService.listAssetService(req.query,req.loggedUser);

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
module.exports = { listAssetService };
