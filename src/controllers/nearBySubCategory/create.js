const { nearBySubCategoryService } = require("../../services/index");
const utils = require("../../utils/index");

const createNearBySubCategory = async (req, res, next) => {
  try {
    const data = await nearBySubCategoryService.createNearBySubCategory(
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.NEAR_BY_SUB_CATEGORY_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createNearBySubCategory };
