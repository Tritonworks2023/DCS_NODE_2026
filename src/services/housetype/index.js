const { createHouseType } = require("./create");
const { listHouseType } = require("./list");
const { deleteHouseType } = require("./delete");
const { updateHouseType } = require("./update");
const { getHouseType } = require("./get");

module.exports = {
  createHouseType,
  deleteHouseType,
  updateHouseType,
  listHouseType,
  getHouseType,
};
