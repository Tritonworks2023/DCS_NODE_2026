const { billCategoriesService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteBillCategory = async (req, res, next) => {
  try {
    const data = await billCategoriesService.deleteBillCategory(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.CATEGORY_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteBillCategory };
