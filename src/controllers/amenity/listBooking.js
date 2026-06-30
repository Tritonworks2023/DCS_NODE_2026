const { amenityservice } = require("../../services/index");
const utils = require("../../utils/index");

const listBooking = async (req, res, next) => {
  try {
    const data = await amenityservice.listBooking(req.query, req.loggedUser);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.FETCHED_BOOKING_LIST_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listBooking };
