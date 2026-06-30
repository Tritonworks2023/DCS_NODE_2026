const model = require("../../model/index");

const createTemplate = async (payload) => {
  const data = await model.invoiceTemplateModel.create({ ...payload });
  return data;
};
module.exports = { createTemplate };
