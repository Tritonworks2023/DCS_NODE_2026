const { createEmergencyContact } = require("./create");
const { listEmergencyContact } = require("./list");
const { deleteEmergencyContact } = require("./delete");
const { updateEmergencyContact } = require("./update");
const { getEmergencyContact } = require("./get");

module.exports = {
  createEmergencyContact,
  deleteEmergencyContact,
  updateEmergencyContact,
  listEmergencyContact,
  getEmergencyContact,
};
