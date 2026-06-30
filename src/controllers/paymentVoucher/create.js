const { paymentvoucherService } = require("../../services/index");
const utils = require("../../utils/index");

const createPaymentVoucher = async (req, res, next) => {
  try {
    const data = await paymentvoucherService.createPaymentVoucher(req.body);

    return res.json({
      Status: "Success",
      Message: "Payment Voucher created successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createPaymentVoucher };
