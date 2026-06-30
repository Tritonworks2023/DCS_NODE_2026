const { voucherAllocationService } = require("../../services/index");
const utils = require("../../utils/index");

const listPaymentVoucherAllocation = async (req, res, next) => {
  try {
    const data = await voucherAllocationService.listPaymentVoucherAllocation(
      req.query
    );

    return res.json({
      Status: "Success",
      Message: "Payment Vouchers Allocation fetched successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listPaymentVoucherAllocation };
