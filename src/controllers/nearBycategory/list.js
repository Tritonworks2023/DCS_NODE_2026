const { nearByCategoryService } = require("../../services/index");
const utils = require("../../utils/index");

const listNearByCategory = async (req, res, next) => {
  try {
    const data = await nearByCategoryService.listNearByCategory(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.NEAR_BY_CATEGORY_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listNearByCategory };
