const { voucherAllocationService } = require("../../services/index");
const utils = require("../../utils/index");

const getVoucherAllocation = async (req, res, next) => {
  try {
    const data = await voucherAllocationService.getVoucherAllocation(
      req.params.id
    );

    return res.json({
      Status: "Success",
      Message: "Payment Voucher Allocation fetched successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getVoucherAllocation };
