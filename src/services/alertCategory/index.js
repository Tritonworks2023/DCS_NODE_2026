const { createAlertCategory } = require("./create");
const { listAlertCategory } = require("./list");
const { deleteAlertCategory } = require("./delete");
const { updateAlertCategory } = require("./update");
const { getAlertcategory } = require("./get");

module.exports = {
  createAlertCategory,
  deleteAlertCategory,
  updateAlertCategory,
  listAlertCategory,
  getAlertcategory,
};
