const { nearBySubCategoryService } = require("../../services/index");
const utils = require("../../utils/index");

const updateNearBySubCategory = async (req, res, next) => {
  try {
    const data = await nearBySubCategoryService.updateNearBySubCategory(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.NEAR_BY_SUB_CATEGORY_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateNearBySubCategory };
