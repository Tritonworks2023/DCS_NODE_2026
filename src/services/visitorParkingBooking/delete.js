const model = require("../../model/index");

const deleteVisitorParkingBooking = async (id) => {
  const data = await model.visitorParkingBookingModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteVisitorParkingBooking };
