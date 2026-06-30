const { createGate } = require("./create");
const { listCommunityGate } = require("./list");
const { deleteGate } = require("./delete");
const { updateCommunityGate } = require("./update");
const { getGate } = require("./get");
const { assignGate } = require("./assigngate");
const { listAssignedGate } = require("./listAssignGate");

module.exports = {
  createGate,
  deleteGate,
  updateCommunityGate,
  listCommunityGate,
  getGate,
  assignGate,
  listAssignedGate,
};
