const { createAmenity } = require("./create");
const { listAmenities } = require("./list");
const { deleteAmenity } = require("./delete");
const { updateAmenity } = require("./update");
const { getAmenity } = require("./get");
const { createSlot } = require("./slotSchedule");
const { listSlots } = require("./listslots");
const { createBooking } = require("./booking");
const { listBooking } = require("./listBooking");
const { updateHoldStatus } = require("./updateHoldstatus");
const { updateBooking } = require("./updateBooking");

module.exports = {
  createAmenity,
  deleteAmenity,
  updateAmenity,
  listAmenities,
  getAmenity,
  createSlot,
  listSlots,
  createBooking,
  listBooking,
  updateHoldStatus,
  updateBooking,
};
