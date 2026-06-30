const { voucherAllocationService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteVoucherAllocation = async (req, res, next) => {
  try {
    const data = await voucherAllocationService.deleteVoucherAllocation(
      req.params.id
    );

    return res.json({
      Status: "Success",
      Message: "Payment Voucher Allocation deleted successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteVoucherAllocation };
