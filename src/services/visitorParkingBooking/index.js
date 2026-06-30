const { createVisitorParkingBooking } = require("./create");
const { listVisitorParkingBooking } = require("./list");
const { deleteVisitorParkingBooking } = require("./delete");
const { updateVisitorParkingBooking } = require("./update");
const { getVisitorParkingBooking } = require("./get");
const { listVisitorParking } = require("./perkinglist");

module.exports = {
  createVisitorParkingBooking,
  listVisitorParkingBooking,
  deleteVisitorParkingBooking,
  updateVisitorParkingBooking,
  getVisitorParkingBooking,
  listVisitorParking,
};
