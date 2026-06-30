const { alertSubCategoryService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteSubAlertCategory = async (req, res, next) => {
  try {
    const data = await alertSubCategoryService.deleteSubAlertCategory(
      req.params.id
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.ALERT_SUB_CATEGORY_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteSubAlertCategory };
