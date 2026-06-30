const { inventoryService } = require("../../services/index");
const utils = require("../../utils/index");

const getInventory = async (req, res, next) => {
  try {
    const data = await inventoryService.getInventory(req.params.id);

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
module.exports = { getInventory };
