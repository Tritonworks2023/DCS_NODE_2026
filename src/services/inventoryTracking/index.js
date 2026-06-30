const { createInventoryTracking } = require("./create");
const { listInventoryTracking } = require("./list");
const { deleteInventoryTracking } = require("./delete");
const { updateInventoryTracking } = require("./update");
const { getInventoryTracking } = require("./get");

module.exports = {
  createInventoryTracking,
  deleteInventoryTracking,
  updateInventoryTracking,
  listInventoryTracking,
  getInventoryTracking,
};
