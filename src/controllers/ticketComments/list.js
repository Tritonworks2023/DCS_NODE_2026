const { ticketCommentsService } = require("../../services/index");
const utils = require("../../utils/index");

const listTicketComments = async (req, res, next) => {
  try {
    const data = await ticketCommentsService.listTicketComments(req.query);

    return res.json({
      Status: "Success",
      Message: "Ticket Comments Fetched Successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listTicketComments };
