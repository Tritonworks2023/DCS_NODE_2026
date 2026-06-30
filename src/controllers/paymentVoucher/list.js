const { paymentvoucherService } = require("../../services/index");
const utils = require("../../utils/index");

const listPaymentVoucher = async (req, res, next) => {
  try {
    const data = await paymentvoucherService.listPaymentVoucher(req.query);

    return res.json({
      Status: "Success",
      Message: "Payment Vouchers fetched successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listPaymentVoucher };
