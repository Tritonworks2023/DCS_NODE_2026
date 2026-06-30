const { ticketservice } = require("../../../services/index");
const { ticketStatus, successMsg } = require("../../../utils");

const ticketRaiseCount = async (req, res, next) => {
  try {
    const payload = req.body;

    const record = await ticketservice.ticketCount();

    const obj = {
      close_count: 0,
      completed_count: 0,
      inprogress_count: 0,
      open_count: 0,
      pending_count: 0,
    };

    record.forEach((el) => {
      if (el.status === ticketStatus.Open) {
        obj.open_count = obj.open_count + 1;
      } else if (el.status === ticketStatus.closed) {
        obj.close_count = obj.close_count + 1;
      } else if (el.status === ticketStatus.completed) {
        obj.completed_count = obj.completed_count + 1;
      } else if (el.status === ticketStatus.inProgress) {
        obj.inprogress_count = obj.inprogress_count + 1;
      } else if (el.status === ticketStatus.pending) {
        obj.pending_count = obj.pending_count + 1;
      }
    });

    return res.json({
      Status: "Success",
      Message: successMsg.TICKET_FETCHED_SUCCESSFULLY,
      Data: obj,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};

module.exports = { ticketRaiseCount };
