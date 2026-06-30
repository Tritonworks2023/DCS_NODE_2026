const { alertCategoryService } = require("../../services/index");
const utils = require("../../utils/index");

const updateAlertCategory = async (req, res, next) => {
  try {
    const data = await alertCategoryService.updateAlertCategory(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.ALERT_CATEGORY_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateAlertCategory };
