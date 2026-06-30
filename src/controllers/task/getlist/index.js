const { taskService } = require("../../../services/index");

const { errorMsg, successMsg } = require("../../../utils");

const getTicketList = async (req, res, next) => {
  try {
    //** service call */

    const list = await taskService.ticketList(req.query);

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

module.exports = { getTicketList };
