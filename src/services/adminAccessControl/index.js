const { createAdminAccess } = require("./create");
const { listAdminAccess } = require("./list");
const { deleteAdminAccess } = require("./delete");
const { updateAdminAccess } = require("./update");
const { getAccess } = require("./getAccess");
const { getAccessById } = require("./getbyid");

module.exports = {
  createAdminAccess,
  deleteAdminAccess,
  updateAdminAccess,
  listAdminAccess,
  getAccess,
  getAccessById,
};
