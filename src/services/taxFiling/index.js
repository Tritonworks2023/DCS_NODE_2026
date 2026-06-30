const { createTaxFiling } = require("./create");
const { listTaxFiling } = require("./list");
const { deletetaxFiling } = require("./delete");
const { updateTaxFiling } = require("./update");
const { getTaxFiling } = require("./get");

module.exports = {
  createTaxFiling,
  listTaxFiling,
  deletetaxFiling,
  updateTaxFiling,
  getTaxFiling,
};
