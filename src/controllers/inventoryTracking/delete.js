const { inventoryTrackingService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteInventoryTracking = async (req, res, next) => {
  try {
    const data = await inventoryTrackingService.deleteInventoryTracking(
      req.params.id
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.INVENTORY_TRACKING_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteInventoryTracking };
