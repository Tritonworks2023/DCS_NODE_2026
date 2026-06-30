const { createFlatManagement } = require("./create");
const { listFlatManagement } = require("./list");
const { deleteFlatManagement } = require("./delete");
const { updateFlatManagement } = require("./update");
const { getFlatManagement } = require("./get");

module.exports = {
  createFlatManagement,
  deleteFlatManagement,
  updateFlatManagement,
  listFlatManagement,
  getFlatManagement,
};
