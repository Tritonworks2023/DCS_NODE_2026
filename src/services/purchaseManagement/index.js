const { createPurchase } = require("./create");
const { listPurchase } = require("./list");
const { deletePurchase } = require("./delete");
const { updatePurchase } = require("./update");
const { getPurchase } = require("./get");
const { approvePurchase } = require("./approveStatus");

module.exports = {
  createPurchase,
  listPurchase,
  deletePurchase,
  updatePurchase,
  getPurchase,
  approvePurchase,
};
