const { createCommunity } = require("./create");
const { listCommunity } = require("./list");
const { deleteCommunity } = require("./delete");
const { updateCommunity } = require("./update");
const { communityById } = require("./get");

module.exports = {
  createCommunity,
  deleteCommunity,
  updateCommunity,
  listCommunity,
  communityById,
};
