const model = require("../../model/index");

const updateMeeting = async (id, payload) => {
  const data = await model.meetingModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateMeeting };
