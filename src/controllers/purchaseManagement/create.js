const { purchaseManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const createPurchase = async (req, res, next) => {
  try {
    const data = await purchaseManagementService.createPurchase(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.PURCHASE_REQUEST_RAISED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createPurchase };
