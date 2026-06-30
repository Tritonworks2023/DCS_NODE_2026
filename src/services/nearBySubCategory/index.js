const { createNearBySubCategory } = require("./create");
const { listNearBySubCategory } = require("./list");
const { deleteNearBySubCategory } = require("./delete");
const { updateNearBySubCategory } = require("./update");
const { getNearBySubcategory } = require("./get");

module.exports = {
  createNearBySubCategory,
  deleteNearBySubCategory,
  updateNearBySubCategory,
  listNearBySubCategory,
  getNearBySubcategory,
};
