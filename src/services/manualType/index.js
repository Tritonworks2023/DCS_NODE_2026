const { creatLanguage } = require("./create");
const { listLanguage } = require("./list");
const { deleteLanguage } = require("./delete");
const { updateLanguage } = require("./update");
const { getLanguage } = require("./get");

module.exports = {
  creatLanguage,
  deleteLanguage,
  updateLanguage,
  listLanguage,
  getLanguage,
};
