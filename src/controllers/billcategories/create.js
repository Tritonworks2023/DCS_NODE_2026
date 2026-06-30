const { billCategoriesService } = require("../../services/index");
const utils = require("../../utils/index");

const createBillCategory = async (req, res, next) => {
  try {
    const data = await billCategoriesService.createBillCategory(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.CATEGORY_ADDED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createBillCategory };
