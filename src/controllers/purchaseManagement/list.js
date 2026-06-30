const { purchaseManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const listPurchase = async (req, res, next) => {
  try {
    const data = await purchaseManagementService.listPurchase(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.PURCHASE_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listPurchase };
