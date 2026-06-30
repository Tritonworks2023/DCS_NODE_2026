const { createimportantContact } = require("./create");
const { listimportantContact } = require("./list");
const { deleteimportantContact } = require("./delete");
const { updateimportantContact } = require("./update");
const { getimportantContact } = require("./get");

module.exports = {
  createimportantContact,
  listimportantContact,
  deleteimportantContact,
  updateimportantContact,
  getimportantContact,
};
