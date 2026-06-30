const { createReading } = require("./create");
const { listWaterReading } = require("./list");
const { deleteData } = require("./delete");
const { updateReading } = require("./update");
const { getData } = require("./get");

module.exports = {
  createReading,
  listWaterReading,
  deleteData,
  updateReading,
  getData,
};
