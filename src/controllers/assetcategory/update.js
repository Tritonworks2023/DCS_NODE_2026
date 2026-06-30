const { assetCategoriesService } = require("../../services/index");
const utils = require("../../utils/index");

const updateAssetCategory = async (req, res, next) => {
  try {
    const data = await assetCategoriesService.updateAssetCategory(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.ASSET_CATEGORY_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateAssetCategory };
