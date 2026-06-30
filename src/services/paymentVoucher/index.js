const { createPaymentVoucher } = require("./create");
const { listPaymentVoucher } = require("./list");
const { deleteVoucher } = require("./delete");
const { updatevoucher } = require("./update");
const { getVoucher } = require("./get");

module.exports = {
  createPaymentVoucher,
  deleteVoucher,
  updatevoucher,
  listPaymentVoucher,
  getVoucher,
};
