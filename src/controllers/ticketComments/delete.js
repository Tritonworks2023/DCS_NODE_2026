const { ticketCommentsService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteTicketComment = async (req, res, next) => {
  try {
    const data = await ticketCommentsService.deleteTicketComment(req.params.id);

    return res.json({
      Status: "Success",
      Message: "Ticket Comment Deleted Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteTicketComment };
