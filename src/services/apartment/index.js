const { createApartment } = require("./create");
const { listApartment } = require("./list");
const { deleteApartment } = require("./delete");
const { updateApartment } = require("./update");
const { apartmentById } = require("./getbyid");

module.exports = {
  createApartment,
  listApartment,
  deleteApartment,
  updateApartment,
  apartmentById,
};
