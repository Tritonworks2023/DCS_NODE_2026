const { purchaseManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const updatePurchase = async (req, res, next) => {
  try {
    const data = await purchaseManagementService.updatePurchase(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.PURCHASE_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updatePurchase };
