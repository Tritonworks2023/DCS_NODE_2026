const { shoprentalInvoiceService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteShopInv = async (req, res, next) => {
  try {
    const data = await shoprentalInvoiceService.deleteShopRentalInvoice(req.params.id);

    return res.json({
      Status: "Success",
      Message: "Data Deleted",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteShopInv };
