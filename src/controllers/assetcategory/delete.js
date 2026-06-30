const { assetCategoriesService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteAssetCategory = async (req, res, next) => {
  try {
    const data = await assetCategoriesService.deleteAssetCategory(
      req.params.id
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.ASSET_CATEGORY_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteAssetCategory };
