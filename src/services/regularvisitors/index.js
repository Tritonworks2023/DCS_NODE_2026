const { createRegularVisitor } = require("./create");
const { listregularVisitors } = require("./list");
const { deleteRegularVisitors } = require("./delete");
const { updateRegularVisitor } = require("./update");
const { getRegularVisitor } = require("./get");
const { getByVisitorId } = require("./getbyvisitor");

module.exports = {
  createRegularVisitor,
  deleteRegularVisitors,
  updateRegularVisitor,
  listregularVisitors,
  getRegularVisitor,
  getByVisitorId,
};
