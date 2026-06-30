const { voucherAllocationService } = require("../../services/index");
const utils = require("../../utils/index");

const updatevoucherAllocation = async (req, res, next) => {
  try {
    const data = await voucherAllocationService.updatevoucherAllocation(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: "Payment Voucher Allocation updated successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updatevoucherAllocation };
