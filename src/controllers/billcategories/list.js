const { billCategoriesService } = require("../../services/index");
const utils = require("../../utils/index");

const listBillCategories = async (req, res, next) => {
  try {
    const data = await billCategoriesService.listBillCategories(req.query);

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
module.exports = { listBillCategories };
