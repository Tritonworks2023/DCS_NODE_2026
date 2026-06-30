const { visitorParkingBookingService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteVisitorParkingBooking = async (req, res, next) => {
  try {
    const data = await visitorParkingBookingService.deleteVisitorParkingBooking(
      req.params.id
    );

    return res.json({
      Status: "Success",
      Message: "Parking Booking Deleted",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteVisitorParkingBooking };
