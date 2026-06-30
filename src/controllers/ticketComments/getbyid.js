const { ticketCommentsService } = require("../../services/index");
const utils = require("../../utils/index");

const getTicketComment = async (req, res, next) => {
  try {
    const data = await ticketCommentsService.getTicketComment(req.params.id);

    return res.json({
      Status: "Success",
      Message: "Ticket Comment Fetched Successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getTicketComment };
