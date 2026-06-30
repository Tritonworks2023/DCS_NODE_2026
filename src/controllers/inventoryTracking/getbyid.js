const { inventoryTrackingService } = require("../../services/index");
const utils = require("../../utils/index");

const getInventoryTracking = async (req, res, next) => {
  try {
    const data = await inventoryTrackingService.getInventoryTracking(
      req.params.id
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.INVENTORY_TRACKING_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getInventoryTracking };
