const model = require("../../model/index");

const createimportantContact = async (payload) => {
  const data = await model.importantcontact.create({ ...payload });
  return data;
};
module.exports = { createimportantContact };
