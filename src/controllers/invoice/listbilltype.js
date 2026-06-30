const { invoiceService } = require("../../services/index");
const utils = require("../../utils/index");

const listBillType = async (req, res, next) => {
  try {
    const data = await invoiceService.listBillType(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.INVOICE_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listBillType };
