const { createVendor } = require("./create");
const { deleteVendor } = require("./delete");
const { updatevendor } = require("./update");
const { listVendor } = require("./listVendor");
const { vendorById } = require("./getvendor");

module.exports = {
  createVendor,
  deleteVendor,
  updatevendor,
  listVendor,
  vendorById,
  listVendor,
};
