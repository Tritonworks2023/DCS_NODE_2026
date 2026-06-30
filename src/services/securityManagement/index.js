const { createSecurityManagement } = require("./create");
const { listSecurityManagement } = require("./list");
const { deleteSecurityManagement } = require("./delete");
const { updateSecurityManagement } = require("./update");
const { getSecurityManagement } = require("./get");


module.exports = {
  createSecurityManagement,
  deleteSecurityManagement,
  updateSecurityManagement,
  listSecurityManagement,
  getSecurityManagement,
};
