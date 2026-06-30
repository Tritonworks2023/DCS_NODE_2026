const { createPet } = require("./create");
const { listPets } = require("./list");
const { deletePet } = require("./delete");
const { updatePet } = require("./update");
const { getPet } = require("./get");

module.exports = {
  createPet,
  listPets,
  deletePet,
  updatePet,
  getPet,
};
