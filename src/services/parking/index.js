const { createParking } = require("./create");
const { listParking } = require("./list");
const { deleteParking } = require("./delete");
const { updateParking } = require("./update");
const { getParking } = require("./get");

module.exports = {
  createParking,
  deleteParking,
  updateParking,
  listParking,
  getParking,
};
