const { ticketCommentsService } = require("../../services/index");
const utils = require("../../utils/index");

const updateTicketComment = async (req, res, next) => {
  try {
    const data = await ticketCommentsService.updateTicketComment(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: "Ticket Comment Updated Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateTicketComment };
