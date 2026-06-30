const { ticketservice } = require("../../../services/index");

const { errorMsg, successMsg, ticketStatus } = require("../../../utils");

const getTicketList = async (req, res, next) => {
  try {
    //** service call */

    const list = await ticketservice.ticketList(req.query);

    return res.json({
      Status: "Success",
      Message: successMsg.TICKET_FETCHED_SUCCESSFULLY,
      Data: list,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};

const ticketType = async (req, res, next) => {
  try {
    // Convert object → array of values
    const list = Object.values(ticketStatus);

    return res.json({
      Status: "Success",
      Message: successMsg.TICKET_FETCHED_SUCCESSFULLY,
      Data: list,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};


module.exports = { getTicketList ,ticketType};
