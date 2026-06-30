const { createNotice } = require("./create");
const { listNotice } = require("./list");
const { deleteNotice } = require("./delete");
const { updateNotice } = require("./update");
const { getNotice } = require("./get");
const { updateViewNotice } = require("./updateview");

module.exports = {
  createNotice,
  deleteNotice,
  updateNotice,
  listNotice,
  getNotice,
  updateViewNotice,
};
