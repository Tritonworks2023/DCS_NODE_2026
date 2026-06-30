const { nearBySubCategoryService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteNearBySubCategory = async (req, res, next) => {
  try {
    const data = await nearBySubCategoryService.deleteNearBySubCategory(
      req.params.id
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.NEAR_BY_SUB_CATEGORY_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteNearBySubCategory };
