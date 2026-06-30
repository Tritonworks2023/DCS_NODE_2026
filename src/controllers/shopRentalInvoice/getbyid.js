const { shoprentalInvoiceService } = require("../../services/index");
const utils = require("../../utils/index");

const getShopInv = async (req, res, next) => {
  try {
    const data = await shoprentalInvoiceService.getShopRentalInv(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.DATA_RETRIVED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getShopInv };
