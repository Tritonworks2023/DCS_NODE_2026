const { createAdvance } = require("./create");
const { listResidentAdv } = require("./list");
const { deleteResidentAdv } = require("./delete");
const { updateResidentAdv } = require("./update");
const { getResidentAdv } = require("./get");

module.exports = {
  createAdvance,
  listResidentAdv,
  deleteResidentAdv,
  updateResidentAdv,
  getResidentAdv,
};
