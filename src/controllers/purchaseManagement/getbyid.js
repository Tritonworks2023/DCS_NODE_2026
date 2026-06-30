const { purchaseManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const getPurchase = async (req, res, next) => {
  try {
    const data = await purchaseManagementService.getPurchase(req.params.id);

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
module.exports = { getPurchase };
