const { ticketservice } = require("../../../services/index");
const { errorMsg, successMsg } = require("../../../utils");

const ticketRaiseUsingMobile = async (req, res, next) => {
  try {
    const payload = req.body;

    const record = await ticketservice.requestTicketMobile(payload);

    return res.json({
      Status: "Success",
      Message: successMsg.TICKET_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};

module.exports = { ticketRaiseUsingMobile };
