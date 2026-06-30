const { ticketservice } = require("../../../services/index");
const { successMsg } = require("../../../utils");

const ticketStatusUpdate = async (req, res, next) => {
  try {
    //** service call */

    const payload = req.body;
    const { id } = req.params;

    const data = await ticketservice.updateTicketStatusRecord(id, payload);

    return res.json({
      Status: "Success",
      Message: successMsg.TICKET_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};

module.exports = { ticketStatusUpdate };
