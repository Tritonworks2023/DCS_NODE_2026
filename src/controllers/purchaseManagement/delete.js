const { purchaseManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const deletePurchase = async (req, res, next) => {
  try {
    const data = await purchaseManagementService.deletePurchase(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.PURCHASE_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deletePurchase };
