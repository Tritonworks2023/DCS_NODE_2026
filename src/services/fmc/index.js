const { createFmc } = require("./create");
const { listFmc } = require("./list");
const { deleteFmc } = require("./delete");
const { updateFmc } = require("./update");
const { getFmc } = require("./get");

module.exports = {
  createFmc,
  deleteFmc,
  updateFmc,
  listFmc,
  getFmc,
};
