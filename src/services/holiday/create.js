const model = require("../../model/index");

const createHoliday = async (payload) => {
  const data = await model.holidayModel.create({ ...payload });
  return data;
};
module.exports = { createHoliday };
