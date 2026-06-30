const { inventoryService } = require("../../services/index");
const utils = require("../../utils/index");

const listInventory = async (req, res, next) => {
  try {
    const data = await inventoryService.listInventory(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.INVENTORY_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listInventory };
