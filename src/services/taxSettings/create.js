const model = require("../../model/index");

const createTax = async (payload) => {
  const data = await model.taxSettingsModel.create({ ...payload });
  return data;
};
module.exports = { createTax };
