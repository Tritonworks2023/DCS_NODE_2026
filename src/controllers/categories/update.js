const { categoryService } = require("../../services/index");
const utils = require("../../utils/index");

const updateCategory = async (req, res, next) => {
  try {
    const data = await categoryService.updateCategory(req.params.id, req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.CATEGORY_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateCategory };
