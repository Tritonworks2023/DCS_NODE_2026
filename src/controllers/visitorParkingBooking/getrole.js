const { visitorParkingBookingService } = require("../../services/index");
const utils = require("../../utils/index");

const getVisitorParkingBooking = async (req, res, next) => {
  try {
    const data = await visitorParkingBookingService.getVisitorParkingBooking(
      req.params.id
    );

    return res.json({
      Status: "Success",
      Message: "Booking Detail Retrived",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getVisitorParkingBooking };
