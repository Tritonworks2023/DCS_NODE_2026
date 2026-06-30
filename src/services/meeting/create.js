const model = require("../../model/index");

const createMeeting = async (payload) => {
  const data = await model.meetingModel.create({ ...payload });
  return data;
};
module.exports = { createMeeting };
