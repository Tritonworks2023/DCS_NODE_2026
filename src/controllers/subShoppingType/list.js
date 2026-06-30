const { subShoppingTypeService } = require("../../services/index");
const utils = require("../../utils/index");

const listSubShoppingTypes = async (req, res, next) => {
  try {
    const data = await subShoppingTypeService.listSubShoppingTypes(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.SHOPPING_TYPE_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listSubShoppingTypes };
