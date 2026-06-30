const { paymentvoucherService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteVoucher = async (req, res, next) => {
  try {
    const data = await paymentvoucherService.deleteVoucher(req.params.id);

    return res.json({
      Status: "Success",
      Message: "Payment Voucher deleted successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteVoucher };
