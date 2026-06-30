const { billCategoriesService } = require("../../services/index");
const utils = require("../../utils/index");

const getBillCategory = async (req, res, next) => {
  try {
    const data = await billCategoriesService.getBillCategory(req.params.id);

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
module.exports = { getBillCategory };
