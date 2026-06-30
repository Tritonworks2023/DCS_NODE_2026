const { requestTicketMobile } = require("./create");
const { ticketList } = require("./list");
const { updateTicketStatusRecord } = require("./updatestatus");
const { ticketCount } = require("./count");
const { viewTicket } = require("./getbyid");

module.exports = {
  requestTicketMobile,
  ticketList,
  updateTicketStatusRecord,
  ticketCount,
  viewTicket,
};
