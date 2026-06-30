const { createSuperAdmin } = require("./create");
const { listSuperAdmin } = require("./list");
const { deleteSuperAdmin } = require("./delete");
const { updateSuperAdmin } = require("./update");
const { getSuperAdmin } = require("./get");

module.exports = {
  createSuperAdmin,
  listSuperAdmin,
  deleteSuperAdmin,
  updateSuperAdmin,
  getSuperAdmin,
};
