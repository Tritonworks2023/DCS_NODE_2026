const { invoiceService } = require("../../services/index");
const utils = require("../../utils/index");

const listInvoice = async (req, res, next) => {
  try {
    const data = await invoiceService.listInvoice(req.query);
    let total_paid = 0;
    let total_unpaid = 0;
    if (data[0]?.pagination[0]?.totalCount > 0) {
      for (const element of data[0].data) {
        if (element.status === "Paid") {
          total_paid += element.total_paid_amount;
        } else {
          total_unpaid += element.total_amount;
        }
      }
    }
    data.push({
      total_paid: Number(total_paid.toFixed(2)),
      total_unpaid: Number(total_unpaid.toFixed(2)),
    });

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
module.exports = { listInvoice };
