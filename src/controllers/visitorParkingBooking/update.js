const { visitorParkingBookingService } = require("../../services/index");
const utils = require("../../utils/index");

const updateVisitorParkingBooking = async (req, res, next) => {
  try {
    const data = await visitorParkingBookingService.updateVisitorParkingBooking(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: "Booking Details Updated Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateVisitorParkingBooking };
