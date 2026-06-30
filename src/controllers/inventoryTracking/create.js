const { inventoryTrackingService } = require("../../services/index");
const utils = require("../../utils/index");

const createInventoryTracking = async (req, res, next) => {
  try {
    const data = await inventoryTrackingService.createInventoryTracking(
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.INVENTORY_TRACKING_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
 console.log(error, "==========error========");
     return res.status(400).json({
      Status: "Failed",
      Message: error.message || "Something went wrong",
      Data: {},
      Code: 400,
    });
   
    next(error);
  }
};
module.exports = { createInventoryTracking };
