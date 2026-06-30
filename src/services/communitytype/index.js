const { createCommunityType } = require("./create");
const { listCommunityType } = require("./list");
const { deleteCommunityType } = require("./delete");
const { updateCommunityType } = require("./update");
const { getCommunityType } = require("./get");

module.exports = {
  createCommunityType,
  deleteCommunityType,
  updateCommunityType,
  listCommunityType,
  getCommunityType,
};
