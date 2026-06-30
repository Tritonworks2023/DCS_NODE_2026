const { visitorParkingBookingService } = require("../../services/index");
const utils = require("../../utils/index");

const listVisitorParkingBooking = async (req, res, next) => {
  try {
    const data = await visitorParkingBookingService.listVisitorParkingBooking(
      req.query
    );

    return res.json({
      Status: "Success",
      Message: "Booking List Retrived",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listVisitorParkingBooking };
