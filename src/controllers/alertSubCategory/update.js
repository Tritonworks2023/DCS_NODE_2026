const { alertSubCategoryService } = require("../../services/index");
const utils = require("../../utils/index");

const updateAlertSubCategory = async (req, res, next) => {
  try {
    const data = await alertSubCategoryService.updateAlertSubCategory(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.ALERT_SUB_CATEGORY_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateAlertSubCategory };
