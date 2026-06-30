const { nearByCategoryService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteNearByCategory = async (req, res, next) => {
  try {
    const data = await nearByCategoryService.deleteNearByCategory(
      req.params.id
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.NEAR_BY_CATEGORY_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteNearByCategory };
