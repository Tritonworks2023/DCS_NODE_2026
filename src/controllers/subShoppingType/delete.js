const { subShoppingTypeService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteSubShoppingTypes = async (req, res, next) => {
  try {
    const data = await subShoppingTypeService.deleteSubShoppingTypes(
      req.params.id
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.SHOPPING_TYPE_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteSubShoppingTypes };
