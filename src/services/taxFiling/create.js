const model = require("../../model/index");

const createTaxFiling = async (payload) => {
  const data = await model.taxFilingModel.create({ ...payload });
  return data;
};
module.exports = { createTaxFiling };
