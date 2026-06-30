const { ticketservice } = require("../../../services/index");
const { successMsg, errorMsg } = require("../../../utils");

const ticketView = async (req, res, next) => {
  try {
    const record = await ticketservice.viewTicket(req.query.ticket_no);

    return res.json({
      Status: "Success",
      Message: successMsg.TICKET_FETCHED_SUCCESSFULLY,
      Data: record,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};

module.exports = { ticketView };
