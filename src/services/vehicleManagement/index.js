const { createVehicle } = require("./create");
const { listVehicles } = require("./list");
const { deleteVehicle } = require("./delete");
const { updateVehicle } = require("./update");
const { getVehicle } = require("./get");

module.exports = {
  createVehicle,
  listVehicles,
  deleteVehicle,
  updateVehicle,
  getVehicle,
};
