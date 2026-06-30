const { nearBySubCategoryService } = require("../../services/index");
const utils = require("../../utils/index");

const getNearBySubcategory = async (req, res, next) => {
  try {
    const data = await nearBySubCategoryService.getNearBySubcategory(
      req.params.id
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.NEAR_BY_SUB_CATEGORY_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getNearBySubcategory };
