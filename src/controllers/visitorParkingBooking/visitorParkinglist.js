const { visitorParkingBookingService } = require("../../services/index");
const utils = require("../../utils/index");

const listVisitorParking = async (req, res, next) => {
  try {
    const data = await visitorParkingBookingService.listVisitorParking(
      req.query
    );

    return res.json({
      Status: "Success",
      Message: "Parking List Retrived",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listVisitorParking };
