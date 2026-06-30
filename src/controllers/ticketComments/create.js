const { ticketCommentsService } = require("../../services/index");
const utils = require("../../utils/index");

const createTicketComment = async (req, res, next) => {
  try {
    const data = await ticketCommentsService.createTicketComment(req.body);

    return res.json({
      Status: "Success",
      Message: "Ticket Comment Created Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createTicketComment };
