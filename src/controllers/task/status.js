const { ticketservice } = require("../../../services/index");

const { errorMsg, successMsg } = require("../../../utils");

const getStatus = async (req, res, next) => {
  try {
    const list = [
      { status: "Open" },
      { status: "Pending" },
      { status: "In Progress" },
      { status: "Close" },
      { status: "Waiting On Customer" },
    ];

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

module.exports = { getStatus };
