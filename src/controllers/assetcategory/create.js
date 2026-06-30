const { assetCategoriesService } = require("../../services/index");
const utils = require("../../utils/index");

const createAssetCategory = async (req, res, next) => {
  try {
    const data = await assetCategoriesService.createAssetCategory(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.ASSET_CATEGORY_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createAssetCategory };
