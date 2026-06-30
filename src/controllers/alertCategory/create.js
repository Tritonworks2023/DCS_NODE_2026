const { alertCategoryService } = require("../../services/index");
const utils = require("../../utils/index");

const createAlertCategory = async (req, res, next) => {
  try {
    const data = await alertCategoryService.createAlertCategory(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.ALERT_CATEGORY_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createAlertCategory };
