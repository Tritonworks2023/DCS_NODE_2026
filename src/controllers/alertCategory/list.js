const { alertCategoryService } = require("../../services/index");
const utils = require("../../utils/index");

const listAlertCategory = async (req, res, next) => {
  try {
    const data = await alertCategoryService.listAlertCategory(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.ALERT_CATEGORY_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listAlertCategory };
