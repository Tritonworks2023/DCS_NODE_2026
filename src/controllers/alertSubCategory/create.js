const { alertSubCategoryService } = require("../../services/index");
const utils = require("../../utils/index");

const createSubAlertCategory = async (req, res, next) => {
  try {
    const data = await alertSubCategoryService.createSubAlertCategory(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.ALERT_SUB_CATEGORY_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createSubAlertCategory };
