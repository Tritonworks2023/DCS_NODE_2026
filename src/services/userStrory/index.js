const { createStory } = require("./create");
const { listStory } = require("./list");
const { deleteStory } = require("./delete");
const { updateStory } = require("./update");
const { getStory } = require("./get");

module.exports = {
  createStory,
  listStory,
  deleteStory,
  updateStory,
  getStory,
};
