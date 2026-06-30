const { assetService } = require("../../services/index");
const utils = require("../../utils/index");

const createAssetService = async (req, res, next) => {
  try {
    const data = await assetService.createAssetService(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.ASSET_SERVICE_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createAssetService };
