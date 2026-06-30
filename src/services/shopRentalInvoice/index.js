const { createShopRentalInv } = require("./create");
const { listShopRentalInvoice } = require("./list");
const { deleteShopRentalInvoice } = require("./delete");
const { updateShopRentalInv } = require("./update");
const { getShopRentalInv } = require("./get");

module.exports = {
  createShopRentalInv,
  deleteShopRentalInvoice,
  updateShopRentalInv,
  listShopRentalInvoice,
  getShopRentalInv,
};
