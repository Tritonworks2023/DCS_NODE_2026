const { createAccess } = require("./create");
const { listAccess } = require("./list");
const { deleteAccess } = require("./delete");
const { updateAccess } = require("./update");
const { getAccess } = require("./get");
const { getAccessById } = require("./getbyid");

module.exports = {
  createAccess,
  deleteAccess,
  updateAccess,
  listAccess,
  getAccess,
  getAccessById,
};
