const { createTemplate } = require("./createTemplate");
const { listTemplate } = require("./listTemplate");
const { deleteTemplate } = require("./deleteTemplate");
const { updateTemplate } = require("./updateTemplate");
const { getTemplate } = require("./getTemplate");
const { listTransactionCode } = require("./transcodelist");

module.exports = {
  createTemplate,
  deleteTemplate,
  updateTemplate,
  listTemplate,
  getTemplate,
  listTransactionCode,
};
