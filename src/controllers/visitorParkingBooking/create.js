const { visitorParkingBookingService } = require("../../services/index");
const utils = require("../../utils/index");

const createVisitorParkingBooking = async (req, res, next) => {
  try {
    const data = await visitorParkingBookingService.createVisitorParkingBooking(
      req.body
    );

    return res.json({
      Status: "Success",
      Message: "Parking Booked Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createVisitorParkingBooking };
