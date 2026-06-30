const { invoiceService } = require("../../services/index");
const utils = require("../../utils/index");

const createInvoice = async (req, res, next) => {
  try {
    const data = await invoiceService.createInvoice(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.INVOICE_GENERATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error);
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createInvoice };
