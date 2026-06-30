const { invoiceService } = require("../../services/index");
const utils = require("../../utils/index");

const updateInvoice = async (req, res, next) => {
  try {
    const data = await invoiceService.updateInvoice(req.params.id, req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.INVOICE_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateInvoice };
