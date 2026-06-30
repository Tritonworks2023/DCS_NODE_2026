const model = require("../../model/index");

const createExpence = async (payload) => {
  const data = await model.expenceManagementModel.create({ ...payload });
  return data;
};
module.exports = { createExpence };
