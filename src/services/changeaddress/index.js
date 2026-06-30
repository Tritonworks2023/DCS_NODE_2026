const { submitChangeAddress } = require("./create");
const { listSubmittedForm } = require("./list");
const { deleteForm } = require("./delete");
const { updateSubmittedForm } = require("./update");
const { getForm } = require("./get");

module.exports = {
  submitChangeAddress,
  deleteForm,
  updateSubmittedForm,
  listSubmittedForm,
  getForm,
};
