const { createTerminology } = require("./create");
const { listTerminology } = require("./list");
const { deleteTerminology } = require("./delete");
const { updateTerminology } = require("./update");
const { terminologyById } = require("./get");
const { listTerminologyType } = require("./terminologyType");

module.exports = {
  createTerminology,
  updateTerminology,
  deleteTerminology,
  terminologyById,
  listTerminology,
  listTerminologyType,
};
