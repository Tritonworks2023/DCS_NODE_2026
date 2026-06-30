const { createTicketComment } = require("./create");
const { listTicketComments } = require("./list");
const { deleteTicketComment } = require("./delete");
const { updateTicketComment } = require("./update");
const { getTicketComment } = require("./get");

module.exports = {
  createTicketComment,
  deleteTicketComment,
  updateTicketComment,
  listTicketComments,
  getTicketComment,
};
