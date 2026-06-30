const model = require("../../model/index");

const getVisitorParkingBooking = async (id) => {
  const data = await model.visitorParkingBookingModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getVisitorParkingBooking };
