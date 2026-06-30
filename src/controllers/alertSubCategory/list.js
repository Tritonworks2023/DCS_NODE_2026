const { alertSubCategoryService } = require("../../services/index");
const utils = require("../../utils/index");

const listAlertSubCategory = async (req, res, next) => {
  try {
    const data = await alertSubCategoryService.listAlertSubCategory(req.query);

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
module.exports = { listAlertSubCategory };
