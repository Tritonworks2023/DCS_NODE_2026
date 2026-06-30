const { alertCategoryService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteAlertCategory = async (req, res, next) => {
  try {
    const data = await alertCategoryService.deleteAlertCategory(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.ALERT_CATEGORY_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteAlertCategory };
