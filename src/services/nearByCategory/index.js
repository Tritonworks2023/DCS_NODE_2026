const { createNearByCategory } = require("./create");
const { listNearByCategory } = require("./list");
const { deleteNearByCategory } = require("./delete");
const { updateNearByCategory } = require("./update");
const { getNearBycategory } = require("./get");

module.exports = {
  createNearByCategory,
  deleteNearByCategory,
  updateNearByCategory,
  listNearByCategory,
  getNearBycategory,
};
