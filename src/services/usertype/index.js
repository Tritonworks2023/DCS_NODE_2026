const { createUsertype } = require("./create");
const { listUsertype } = require("./list");
const { deleteUsertype } = require("./delete");
const { updateUsertype } = require("./update");
const { getuserType } = require("./get");

module.exports = {
  createUsertype,
  listUsertype,
  deleteUsertype,
  updateUsertype,
  getuserType,
};
