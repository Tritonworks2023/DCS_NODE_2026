const model = require("../../model/index");

const createAdvance = async (payload) => {
  const data = await model.resident_advanceModel.create({ ...payload });
  return data;
};
module.exports = { createAdvance };
