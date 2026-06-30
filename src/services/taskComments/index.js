const { createTaskComment } = require("./create");
const { listTaskComments } = require("./list");
const { deleteTaskComment } = require("./delete");
const { updateTaskComment } = require("./update");
const { getTaskComment } = require("./get");

module.exports = {
  createTaskComment,
  deleteTaskComment,
  updateTaskComment,
  listTaskComments,
  getTaskComment,
};
