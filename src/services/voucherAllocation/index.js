const { createPaymentVoucherAllocation } = require("./create");
const { listPaymentVoucherAllocation } = require("./list");
const { deleteVoucherAllocation } = require("./delete");
const { updatevoucherAllocation } = require("./update");
const { getVoucherAllocation } = require("./get");

module.exports = {
  createPaymentVoucherAllocation,
  deleteVoucherAllocation,
  updatevoucherAllocation,
  listPaymentVoucherAllocation,
  getVoucherAllocation,
};
