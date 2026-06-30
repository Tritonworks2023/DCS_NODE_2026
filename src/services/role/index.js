const { createRole } = require("./create");
const { listRoles } = require("./list");
const { deleteRole } = require("./delete");
const { updateRole } = require("./update");
const { roleById } = require("./getrole");

module.exports = {
  createRole,
  listRoles,
  deleteRole,
  updateRole,
  roleById,
};
