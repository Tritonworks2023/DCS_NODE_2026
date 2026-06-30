const { voucherAllocationService } = require("../../services/index");
const utils = require("../../utils/index");

const createPaymentVoucherAllocation = async (req, res, next) => {
  try {
    const data = await voucherAllocationService.createPaymentVoucherAllocation(
      req.body
    );

    return res.json({
      Status: "Success",
      Message: "Payment Voucher Allocation created successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createPaymentVoucherAllocation };
