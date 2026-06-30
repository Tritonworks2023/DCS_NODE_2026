const { inventoryService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteInventory = async (req, res, next) => {
  try {
    const data = await inventoryService.deleteInventory(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.INVENTORY_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteInventory };
