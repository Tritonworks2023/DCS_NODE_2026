const { subShoppingTypeService } = require("../../services/index");
const utils = require("../../utils/index");

const createSubShoppingTypes = async (req, res, next) => {
  try {
    const data = await subShoppingTypeService.createSubShoppingTypes(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.SHOPPING_TYPE_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createSubShoppingTypes };
