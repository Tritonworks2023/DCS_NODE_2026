const { shoprentalInvoiceService } = require("../../services/index");
const utils = require("../../utils/index");

const createShopInv = async (req, res, next) => {
  try {
    const data = await shoprentalInvoiceService.createShopRentalInv(req.body);

    return res.json({
      Status: "Success",
      Message: "Invoice Created Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createShopInv };
