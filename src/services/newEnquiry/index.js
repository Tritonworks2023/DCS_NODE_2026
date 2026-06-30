const { createEnquiry } = require("./create");
const { listEnquiry } = require("./list");
const { deleteEnquiry } = require("./delete");
const { updateEnquiry } = require("./update");
const { getEnquiry } = require("./get");

module.exports = {
  createEnquiry,
  deleteEnquiry,
  updateEnquiry,
  listEnquiry,
  getEnquiry,
};
