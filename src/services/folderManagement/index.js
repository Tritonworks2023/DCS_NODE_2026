const { createFolder } = require("./create");
const { listFolder } = require("./list");
const { deleteFolder } = require("./delete");
const { updateFolder } = require("./update");
const { getFolder } = require("./get");
const { listFilesInsideFolder } = require("./listfilesinsidedir");

module.exports = {
  createFolder,
  deleteFolder,
  updateFolder,
  listFolder,
  getFolder,
  listFilesInsideFolder,
};
