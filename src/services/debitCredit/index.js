const { createCD } = require("./create");
const { listCD } = require("./list");
const { deleteCD } = require("./delete");
const { updateCD } = require("./update");
const { getCD } = require("./get");

module.exports = {
  createCD,
  deleteCD,
  updateCD,
  listCD,
  getCD,
};
