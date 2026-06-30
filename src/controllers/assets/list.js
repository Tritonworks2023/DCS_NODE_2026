const { assetsManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const listAsset = async (req, res, next) => {
  try {
    const data = await assetsManagementService.listAsset(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.ASSET_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listAsset };
