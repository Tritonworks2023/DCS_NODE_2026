const { inventoryService } = require("../../services/index");
const utils = require("../../utils/index");

const createInventory = async (req, res, next) => {
  try {
    const data = await inventoryService.createInventory(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.INVENTORY_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createInventory };
