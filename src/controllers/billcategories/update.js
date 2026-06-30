const { billCategoriesService } = require("../../services/index");
const utils = require("../../utils/index");

const updateBillCategory = async (req, res, next) => {
  try {
    const data = await billCategoriesService.updateBillCategory(
      req.params.id,
      req.body
    );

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
module.exports = { updateBillCategory };
