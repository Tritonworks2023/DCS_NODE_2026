const { shoppingTypeService } = require("../../services/index");
const utils = require("../../utils/index");

const updateShoppingType = async (req, res, next) => {
  try {
    const data = await shoppingTypeService.updateShoppingType(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.SHOPPING_TYPE_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateShoppingType };
