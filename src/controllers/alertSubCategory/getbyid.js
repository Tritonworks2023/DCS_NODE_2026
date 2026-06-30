const { alertSubCategoryService } = require("../../services/index");
const utils = require("../../utils/index");

const getAlertSubcategory = async (req, res, next) => {
  try {
    const data = await alertSubCategoryService.getAlertSubcategory(
      req.params.id
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.ALERT_SUB_CATEGORY_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
const getAlertSubcategoryByCat = async (req, res, next) => {
  try {
    const data = await alertSubCategoryService.getAlertSubcategoryByCat(
      req.params.id
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.ALERT_SUB_CATEGORY_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getAlertSubcategory, getAlertSubcategoryByCat };
