const { invoiceService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteInvoice = async (req, res, next) => {
  try {
    const data = await invoiceService.deleteInvoice(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.INVOICE_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteInvoice };
