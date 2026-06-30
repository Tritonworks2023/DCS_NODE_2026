const { createHoliday } = require("./create");
const { listHoliday } = require("./list");
const { deleteHoliday } = require("./delete");
const { updateHoliday } = require("./update");
const { getHoliday } = require("./get");

module.exports = {
  createHoliday,
  deleteHoliday,
  updateHoliday,
  listHoliday,
  getHoliday,
};
