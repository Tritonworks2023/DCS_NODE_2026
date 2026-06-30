const { createLocation } = require("./create");
const { listLocations } = require("./list");
const { deleteLocation } = require("./delete");
const { updateLocation } = require("./update");
const { getLocation } = require("./get");

module.exports = {
  createLocation,
  deleteLocation,
  updateLocation,
  listLocations,
  getLocation,
};
