const { categoryService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteCategory = async (req, res, next) => {
  try {
    const data = await categoryService.deleteCategory(req.params.id);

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
module.exports = { deleteCategory };
