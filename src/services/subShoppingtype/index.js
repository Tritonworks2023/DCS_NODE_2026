const { createSubShoppingTypes } = require("./create");
const { listSubShoppingTypes } = require("./list");
const { deleteSubShoppingTypes } = require("./delete");
const { updateSubShoppingType } = require("./update");
const { getSubShoppingTypes } = require("./get");

module.exports = {
  createSubShoppingTypes,
  deleteSubShoppingTypes,
  updateSubShoppingType,
  listSubShoppingTypes,
  getSubShoppingTypes,
};
