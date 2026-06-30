const { createVisitorType } = require("./create");
const { listVisitorType } = require("./list");
const { deleteVisitorType } = require("./delete");
const { updateVisitortype } = require("./update");
const { getVisitorType } = require("./get");

module.exports = {
  createVisitorType,
  listVisitorType,
  deleteVisitorType,
  updateVisitortype,
  getVisitorType,
};
