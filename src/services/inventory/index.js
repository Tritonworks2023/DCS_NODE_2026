const { createInventory } = require("./create");
const { listInventory } = require("./list");
const { deleteInventory } = require("./delete");
const { updateInventory } = require("./update");
const { getInventory } = require("./get");

module.exports = {
  createInventory,
  deleteInventory,
  updateInventory,
  listInventory,
  getInventory,
};
