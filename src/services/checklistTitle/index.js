const { createChecklistTitle } = require("./create");
const { listChecklistTitle } = require("./list");
const { deleteChecklistTitle } = require("./delete");
const { updateCheckListTitle } = require("./update");
const { getCheckListTitle } = require("./get");

module.exports = {
  createChecklistTitle,
  deleteChecklistTitle,
  updateCheckListTitle,
  listChecklistTitle,
  getCheckListTitle,
};
