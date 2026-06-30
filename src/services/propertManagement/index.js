const { createPropertyManagement } = require("./create");
const { listPropertyManagement } = require("./list");
const { deletePropertyManagement } = require("./delete");
const { updatePropertyManagement } = require("./update");
const { getPropertyManagement } = require("./get");

module.exports = {
  createPropertyManagement,
  deletePropertyManagement,
  updatePropertyManagement,
  listPropertyManagement,
  getPropertyManagement,
};
