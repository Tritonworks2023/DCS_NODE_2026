const { categoryService } = require("../../services/index");
const utils = require("../../utils/index");

const getCategory = async (req, res, next) => {
  try {
    const data = await categoryService.getCategory(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.CATEGORY_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getCategory };
