const { createVisitor } = require("./create");
const { listVisitor } = require("./list");
const { deleteVisitor } = require("./delete");
const { updateVisitor } = require("./update");
const { getVisitor } = require("./get");
const { getVisitorByIC } = require("./getByIC");
const { listCondoUsingFilter } = require("./listbycondo");
const { listLevel } = require("./listlevel");
const { listTimeExceededVisitors } = require("./listByTime");

module.exports = {
  createVisitor,
  listVisitor,
  deleteVisitor,
  updateVisitor,
  getVisitor,
  getVisitorByIC,
  listCondoUsingFilter,
  listLevel,
  listTimeExceededVisitors,
};
