const { createTax } = require("./create");
const { listTax } = require("./list");
const { deleteTax } = require("./delete");
const { updateTax } = require("./update");
const { getTax } = require("./get");

module.exports = {
  createTax,
  updateTax,
  deleteTax,
  getTax,
  listTax,
};
