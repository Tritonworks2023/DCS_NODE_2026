const { assignParking } = require("./create");
const { listAssignedParking } = require("./list");
const { unassignParking } = require("./delete");
const { updateAssignedParking } = require("./update");
const { getAssignedParking } = require("./get");

module.exports = {
  assignParking,
  listAssignedParking,
  unassignParking,
  updateAssignedParking,
  getAssignedParking,
};
