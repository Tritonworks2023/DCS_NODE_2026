const { assetsManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteAsset = async (req, res, next) => {
  try {
    const data = await assetsManagementService.deleteAsset(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.ASSET_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteAsset };
