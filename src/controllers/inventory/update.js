const { inventoryService } = require("../../services/index");
const utils = require("../../utils/index");

const updateInventory = async (req, res, next) => {
  try {
    const data = await inventoryService.updateInventory(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.INVENTORY_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateInventory };
