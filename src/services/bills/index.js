const { createBill } = require("./create");
const { listBill } = require("./list");
const { deleteBill } = require("./delete");
const { updateBill } = require("./update");
const { getBill } = require("./get");

module.exports = {
  createBill,
  deleteBill,
  updateBill,
  listBill,
  getBill,
};
